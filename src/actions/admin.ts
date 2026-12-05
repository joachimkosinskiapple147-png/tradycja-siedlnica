'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { uniqueSlug } from '@/lib/slug';
import { dbErr, dbHint } from '@/lib/dbError';
import { extractYouTubeId } from '@/lib/youtube';
import { isMissingColumnErr, parseTranslationsJson } from '@/lib/action-helpers';

async function requireUser() {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect('/admin/login');
  return supabase;
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/admin/login');
}

type ActionResult = { ok: boolean; message: string; id?: string; slug?: string };

function str(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === 'string' ? v.trim() : '';
}
function numOrNull(fd: FormData, key: string): number | null {
  const v = str(fd, key);
  if (!v) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/**
 * Zapis konia (utworzenie lub edycja). Obsługuje pola tekstowe, status, cenę,
 * SEO, rodowód, listę zdjęć (URL + pozycja) oraz linki do filmów YouTube.
 */
export async function saveHorse(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) {
    return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane (patrz README).' };
  }
  const supabase = await requireUser();

  const id = str(fd, 'id') || null;
  const name = str(fd, 'name');
  if (name.length < 2) return { ok: false, message: 'Podaj imię konia.' };

  const slug = await uniqueSlug(supabase, 'horses', name, id);
  const translations = parseTranslationsJson(fd);

  const horseRow = {
    name,
    slug,
    status: str(fd, 'status') || 'na_sprzedaz',
    publish: str(fd, 'publish') || 'szkic',
    featured: fd.get('featured') === 'on',
    position: numOrNull(fd, 'position') ?? 0,
    birth_year: numOrNull(fd, 'birth_year'),
    birth_date: str(fd, 'birth_date') || null,
    sex: str(fd, 'sex') || 'walach',
    breed: str(fd, 'breed') || null,
    color: str(fd, 'color') || null,
    height_cm: numOrNull(fd, 'height_cm'),
    origin: str(fd, 'origin') || null,
    discipline: str(fd, 'discipline') || null,
    training_level: str(fd, 'training_level') || null,
    temperament: str(fd, 'temperament') || null,
    training_state: str(fd, 'training_state') || null,
    achievements: str(fd, 'achievements') || null,
    description: str(fd, 'description') || null,
    price: str(fd, 'price') || 'Cena na zapytanie',
    seo_title: str(fd, 'seo_title') || null,
    seo_description: str(fd, 'seo_description') || null,
    updated_at: new Date().toISOString(),
  };

  let horseId = id;
  let pedImageDropped = false;
  let pedMarker: { url: string; alt: string } | null = null;
  let translationsDropped = false;

  async function persistHorse(row: Record<string, unknown>): Promise<string | null> {
    if (id) {
      const { error } = await supabase.from('horses').update(row).eq('id', id);
      if (error) throw error;
      return id;
    }
    const { data, error } = await supabase.from('horses').insert(row).select('id').single();
    if (error) throw error;
    return (data as { id: string }).id;
  }

  try {
    try {
      horseId = await persistHorse(Object.keys(translations).length ? { ...horseRow, translations } : horseRow);
    } catch (e) {
      // Stara baza bez kolumny translations (przed migracją 0005) — zapis bez tłumaczeń.
      if (!isMissingColumnErr(e)) throw e;
      translationsDropped = Object.keys(translations).length > 0;
      horseId = await persistHorse(horseRow);
    }

    // Rodowód (upsert 1:1) — razem ze zdjęciem tablicy rodowodowej.
    // Gdy kolumny image_* nie istnieją w starej bazie (przed migracją 0002),
    // zapis powtarzamy bez nich, żeby nie wywalić całego konia.
    const pedigreeBase = {
      horse_id: horseId,
      sire: str(fd, 'ped_sire') || null,
      dam: str(fd, 'ped_dam') || null,
      damsire: str(fd, 'ped_damsire') || null,
      sire_line: str(fd, 'ped_sire_line') || null,
      dam_line: str(fd, 'ped_dam_line') || null,
      notes: str(fd, 'ped_notes') || null,
    };
    const pedigreeFull = {
      ...pedigreeBase,
      image_url: str(fd, 'ped_image_url') || null,
      image_alt: str(fd, 'ped_image_alt') || null,
    };
    try {
      const { error } = await supabase.from('horse_pedigree').upsert(pedigreeFull, { onConflict: 'horse_id' });
      if (error) throw error;
    } catch (e) {
      const msg = e instanceof Error ? e.message : typeof e === 'object' && e !== null ? JSON.stringify(e) : String(e);
      if (!/column|schema cache|PGRST204|42703|image/i.test(msg)) throw e;
      const { error } = await supabase.from('horse_pedigree').upsert(pedigreeBase, { onConflict: 'horse_id' });
      if (error) throw error;
      // Stara baza bez kolumn image_* (przed migracją 0002): koń zapisany,
      // ale zdjęcie przepadło — MUSIMY to głośno powiedzieć, nie udawać sukcesu.
      if (pedigreeFull.image_url) {
        pedMarker = { url: pedigreeFull.image_url, alt: pedigreeFull.image_alt || name };
        pedImageDropped = false;
      } else {
        pedImageDropped = false;
      }
    }

    // Zdjęcia (zastąpienie listy). Pola: image_url[], image_alt[], image_caption[]
    const urls = fd.getAll('image_url').map(String).map((s) => s.trim()).filter(Boolean);
    const alts = fd.getAll('image_alt').map(String);
    const caps = fd.getAll('image_caption').map(String);
    await supabase.from('horse_images').delete().eq('horse_id', horseId);
    if (urls.length || pedMarker) {
      const imgRows = urls.map((url, i) => ({
        horse_id: horseId,
        url,
        alt: alts[i]?.trim() || name,
        caption: caps[i]?.trim() || null,
        position: i,
        is_cover: i === 0,
      }));
      if (pedMarker) {
        imgRows.push({
          horse_id: horseId,
          url: pedMarker.url,
          alt: pedMarker.alt || name,
          caption: 'rodowod',
          position: imgRows.length,
          is_cover: false,
        });
      }
      const { error } = await supabase.from('horse_images').insert(imgRows);
      if (error) throw error;
    }

    // Filmy YouTube
    const vids = fd.getAll('video_id').map(String).map((s) => s.trim()).filter(Boolean);
    const vtitles = fd.getAll('video_title').map(String);
    const vdescs = fd.getAll('video_description').map(String);
    const vcats = fd.getAll('video_category').map(String);
    const vpubs = fd.getAll('video_publish').map(String);
    const vtrs = fd.getAll('video_translations').map(String);
    await supabase.from('horse_videos').delete().eq('horse_id', horseId);
    if (vids.length) {
      const vidRows = vids.map((raw, i) => {
        let vtr: Record<string, unknown> | undefined;
        try {
          const parsed = JSON.parse(vtrs[i] ?? '{}') as unknown;
          if (parsed && typeof parsed === 'object' && Object.keys(parsed).length) vtr = parsed as Record<string, unknown>;
        } catch {
          /* brak tłumaczeń filmu */
        }
        const row: Record<string, unknown> = {
          horse_id: horseId,
          youtube_id: extractYouTubeId(raw) ?? raw,
          title: vtitles[i]?.trim() || null,
          description: vdescs[i]?.trim() || null,
          category: vcats[i]?.trim() || null,
          publish: vpubs[i] !== 'false',
          position: i,
        };
        if (vtr) row.translations = vtr;
        return row;
      });
      try {
        const { error } = await supabase.from('horse_videos').insert(vidRows);
        if (error) throw error;
      } catch (e) {
        // Stara baza bez kolumny translations — zapis filmów bez tłumaczeń.
        if (!isMissingColumnErr(e)) throw e;
        const stripped = vidRows.map((r) => {
          const { translations, ...rest } = r as Record<string, unknown> & { translations?: unknown };
          void translations;
          return rest;
        });
        const { error } = await supabase.from('horse_videos').insert(stripped);
        if (error) throw error;
      }
    }
  } catch (e) {
    console.error('[saveHorse]', e);
    const hint = dbHint(e);
    return { ok: false, message: `Nie udało się zapisać konia (${dbErr(e)}).${hint ? ' ' + hint : ''}` };
  }

  revalidatePath('/admin/konie');
  revalidatePath('/konie');
  revalidatePath(`/konie/${slug}`);
  // Bez redirect(): akcja jest wołana przez useFormState, a redirect() w tym
  // trybie na Cloudflare kończył się stroną 404 („Zabłądziłeś w polu") mimo
  // poprawnego zapisu. Klient sam przechodzi do edycji po `id` (patrz HorseForm).
  if (translationsDropped) {
    return {
      ok: true,
      message: '⚠ Uwaga: koń zapisany, ale TŁUMACZEŃ się nie dało zapisać — baza nie ma jeszcze kolumny translations (uruchom supabase/_RUN_THIS_IN_SQL_EDITOR.sql w Supabase → SQL Editor).',
      id: horseId ?? undefined,
      slug,
    };
  }
  if (pedImageDropped) {
    return {
      ok: true,
      message: '⚠ Uwaga: koń zapisany, ale ZDJĘCIA RODOWODU się nie dało zapisać (błąd magazynu). Spróbuj wgraj zdjęcie ponownie — baza nie ma jeszcze kolumn image_* (uruchom supabase/_RUN_THIS_IN_SQL_EDITOR.sql w Supabase → SQL Editor, potem wgraj zdjęcie ponownie).',
      id: horseId ?? undefined,
      slug,
    };
  }
  if (pedMarker) {
    return { ok: true, message: 'Koń został zapisany (zdjęcie rodowodu zapisane).', id: horseId ?? undefined, slug };
  }
  return { ok: true, message: 'Koń został zapisany.', id: horseId ?? undefined, slug };
}

export async function deleteHorse(id: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('horses').delete().eq('id', id);
  revalidatePath('/admin/konie');
  revalidatePath('/konie');
}

export async function quickSetHorse(id: string, patch: Record<string, unknown>): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('horses').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id);
  revalidatePath('/admin/konie');
  revalidatePath('/konie');
}

// ── Wiadomości ────────────────────────────────────────────────────────────────
export async function setMessageStatus(id: string, status: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('contact_messages').update({ status }).eq('id', id);
  revalidatePath('/admin/wiadomosci');
}

export async function saveMessageNote(id: string, note: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('contact_messages').update({ note }).eq('id', id);
  revalidatePath('/admin/wiadomosci');
}

export async function deleteMessage(id: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('contact_messages').delete().eq('id', id);
  revalidatePath('/admin/wiadomosci');
}

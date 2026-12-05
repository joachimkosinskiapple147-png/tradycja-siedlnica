'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { uniqueSlug } from '@/lib/slug';
import { dbErr, dbHint } from '@/lib/dbError';
import { parseTranslationsJson } from '@/lib/action-helpers';

async function requireUser() {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect('/admin/login');
  return supabase;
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

// ── JEŹDŹCY ─────────────────────────────────────────────────────────────────
export async function saveRider(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane.' };
  const supabase = await requireUser();

  const id = str(fd, 'id') || null;
  const name = str(fd, 'name');
  if (name.length < 2) return { ok: false, message: 'Podaj imię i nazwisko jeźdźca.' };
  const role = str(fd, 'role');
  if (role.length < 2) return { ok: false, message: 'Podaj rolę (np. Trener główny · skoki).' };
  const slug = await uniqueSlug(supabase, 'riders', name, id);

  // Powiązania z końmi usunięte z panelu na zawsze: przy edycji zachowujemy
  // dotychczasową wartość z bazy, przy dodawaniu startujemy z pustą listą.
  let horseSlugs: string[] = [];
  if (id) {
    const { data: existing } = await supabase.from('riders').select('horse_slugs').eq('id', id).maybeSingle();
    horseSlugs = Array.isArray((existing as { horse_slugs?: unknown } | null)?.horse_slugs)
      ? ((existing as { horse_slugs: unknown[] }).horse_slugs.map(String).filter(Boolean) as string[])
      : [];
  }

  const row = {
    name,
    slug,
    role,
    specialty: str(fd, 'specialty') || null,
    experience: str(fd, 'experience') || null,
    achievements: str(fd, 'achievements') || null,
    description: str(fd, 'description') || null,
    phone: str(fd, 'phone') || null,
    image_url: str(fd, 'image_url') || null,
    image_alt: str(fd, 'image_alt') || null,
    horse_slugs: horseSlugs,
    featured: fd.get('featured') === 'on',
    position: numOrNull(fd, 'position') ?? 0,
    publish: str(fd, 'publish') || 'szkic',
  };

  let riderId = id;
  try {
    if (id) {
      const { error } = await supabase.from('riders').update(row).eq('id', id);
      if (error) throw error;
    } else {
      const { data, error } = await supabase.from('riders').insert(row).select('id').single();
      if (error) throw error;
      riderId = data.id;
    }
  } catch (e) {
    console.error('[saveRider]', e);
    const hintR = dbHint(e);
    return { ok: false, message: `Nie udało się zapisać jeźdźca (${dbErr(e)}).${hintR ? ' ' + hintR : ''}` };
  }

  revalidatePath('/admin/jezdcy');
  revalidatePath('/jezdcy');
  revalidatePath(`/jezdcy/${slug}`);
  revalidatePath('/');
  // Bez redirect() — patrz saveHorse: klient sam przechodzi do edycji po `id`.
  return { ok: true, message: 'Jeździec został zapisany.', id: riderId ?? undefined, slug };
}

export async function deleteRider(id: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('riders').delete().eq('id', id);
  revalidatePath('/admin/jezdcy');
  revalidatePath('/jezdcy');
  revalidatePath('/');
}

export async function quickSetRider(id: string, patch: Record<string, unknown>): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('riders').update(patch).eq('id', id);
  revalidatePath('/admin/jezdcy');
  revalidatePath('/jezdcy');
  revalidatePath('/');
}

// ── STANÓWKA (ogiery kryjące) ────────────────────────────────────────────────
export async function saveStallion(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane.' };
  const supabase = await requireUser();

  const id = str(fd, 'id') || null;
  const name = str(fd, 'name');
  if (name.length < 2) return { ok: false, message: 'Podaj imię ogiera.' };
  const slug = await uniqueSlug(supabase, 'stallions', name, id);

  const galleryUrls = fd.getAll('gallery_url').map(String).map((s) => s.trim()).filter(Boolean);
  const galleryAlts = fd.getAll('gallery_alt').map(String);
  const gallery = galleryUrls.map((url, i) => ({
    id: `gallery-${i}`,
    url,
    alt: galleryAlts[i]?.trim() || name,
    position: i,
  }));

  const vidIds = fd.getAll('video_id').map(String).map((s) => s.trim()).filter(Boolean);
  const vidTitles = fd.getAll('video_title').map(String);
  const vidDescs = fd.getAll('video_description').map(String);
  const vidCats = fd.getAll('video_category').map(String);
  const vidPubs = fd.getAll('video_publish').map(String);
  const videos = vidIds.map((youtube_id, i) => ({
    id: `video-${i}`,
    youtube_id,
    title: vidTitles[i]?.trim() || '',
    description: vidDescs[i]?.trim() || undefined,
    category: vidCats[i]?.trim() || undefined,
    publish: vidPubs[i] !== 'false',
    position: i,
  }));

  const baseRow = {
    name,
    slug,
    full_name: str(fd, 'full_name') || null,
    breed: str(fd, 'breed') || null,
    birth_year: numOrNull(fd, 'birth_year'),
    color: str(fd, 'color') || null,
    height_cm: numOrNull(fd, 'height_cm'),
    sire: str(fd, 'sire') || null,
    dam: str(fd, 'dam') || null,
    pedigree_notes: str(fd, 'pedigree_notes') || null,
    description: str(fd, 'description') || null,
    achievements: str(fd, 'achievements') || null,
    covering_price: str(fd, 'covering_price') || null,
    semen: str(fd, 'semen') || null,
    season: str(fd, 'season') || null,
    station: str(fd, 'station') || null,
    image_url: str(fd, 'image_url') || null,
    image_alt: str(fd, 'image_alt') || null,
    featured: fd.get('featured') === 'on',
    position: numOrNull(fd, 'position') ?? 0,
    publish: str(fd, 'publish') || 'szkic',
  };

  // Nowe kolumny (gallery, videos, damsire, sire_line, dam_line,
  // pedigree_image_*). Gdy migracja nie jest jeszcze zastosowana,
  // zapis powtarzamy bez nich (fallback kompatybilny).
  const extendedRow = {
    ...baseRow,
    translations: parseTranslationsJson(fd),
    gallery,
    videos,
    damsire: str(fd, 'damsire') || null,
    sire_line: str(fd, 'sire_line') || null,
    dam_line: str(fd, 'dam_line') || null,
    pedigree_image_url: str(fd, 'pedigree_image_url') || null,
    pedigree_image_alt: str(fd, 'pedigree_image_alt') || null,
  };

  async function persist(row: Record<string, unknown>): Promise<string | null> {
    if (id) {
      const { error } = await supabase.from('stallions').update(row).eq('id', id);
      if (error) throw error;
      return id;
    }
    const { data, error } = await supabase.from('stallions').insert(row).select('id').single();
    if (error) throw error;
    return data.id as string;
  }

  // Błędy Supabase w tym runtime to zwykłe obiekty ({code, message}),
  // NIE instancje Error — dlatego wyciągamy message defensywnie.
  // Bez tego String(e) daje "[object Object]" i fallback nigdy nie startuje.
  function errMsg(e: unknown): string {
    if (e instanceof Error) return e.message;
    if (typeof e === 'object' && e !== null) {
      const m = (e as { message?: unknown }).message;
      if (typeof m === 'string' && m) return m;
      try {
        return JSON.stringify(e);
      } catch {
        /* poniżej */
      }
    }
    return String(e);
  }

  function isMissingColumn(e: unknown): boolean {
    return /column|schema cache|PGRST204|42703/i.test(errMsg(e));
  }

  let stallionId = id;
  try {
    try {
      stallionId = await persist(extendedRow);
    } catch (e) {
      if (!isMissingColumn(e)) throw e;
      try {
        stallionId = await persist(baseRow);
      } catch (e2) {
        // Bardzo stara baza bez kolumny full_name — zapis bez niej.
        if (!isMissingColumn(e2)) throw e2;
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { full_name, ...withoutFullName } = baseRow;
        stallionId = await persist(withoutFullName);
      }
    }
  } catch (e) {
    console.error('[saveStallion]', e);
    return { ok: false, message: `Nie udało się zapisać ogiera (${errMsg(e)}). Spróbuj zapisać ponownie.` };
  }

  revalidatePath('/admin/stanowka');
  revalidatePath('/stanowka');
  revalidatePath(`/stanowka/${slug}`);
  revalidatePath('/');
  // Bez redirect() — patrz saveHorse: klient sam przechodzi do edycji po `id`.
  return { ok: true, message: 'Ogier został zapisany.', id: stallionId ?? undefined, slug };
}

export async function deleteStallion(id: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('stallions').delete().eq('id', id);
  revalidatePath('/admin/stanowka');
  revalidatePath('/stanowka');
  revalidatePath('/');
}

export async function quickSetStallion(id: string, patch: Record<string, unknown>): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('stallions').update(patch).eq('id', id);
  revalidatePath('/admin/stanowka');
  revalidatePath('/stanowka');
  revalidatePath('/');
}

// ── LEGENDY ──────────────────────────────────────────────────────────────────
export async function saveLegend(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane.' };
  const supabase = await requireUser();

  const id = str(fd, 'id') || null;
  const name = str(fd, 'name');
  if (name.length < 2) return { ok: false, message: 'Podaj imię legendy.' };
  const slug = await uniqueSlug(supabase, 'legends', name, id);

  const galleryUrls = fd.getAll('gallery_url').map(String).map((s) => s.trim()).filter(Boolean);
  const galleryAlts = fd.getAll('gallery_alt').map(String);
  const gallery = galleryUrls.map((url, i) => ({
    id: `gallery-${i}`,
    url,
    alt: galleryAlts[i]?.trim() || name,
    position: i,
  }));

  const vidIds = fd.getAll('video_id').map(String).map((s) => s.trim()).filter(Boolean);
  const vidTitles = fd.getAll('video_title').map(String);
  const vidDescs = fd.getAll('video_description').map(String);
  const vidCats = fd.getAll('video_category').map(String);
  const vidPubs = fd.getAll('video_publish').map(String);
  const videos = vidIds.map((youtube_id, i) => ({
    id: `video-${i}`,
    youtube_id,
    title: vidTitles[i]?.trim() || '',
    description: vidDescs[i]?.trim() || undefined,
    category: vidCats[i]?.trim() || undefined,
    publish: vidPubs[i] !== 'false',
    position: i,
  }));

  const baseRow = {
    name,
    slug,
    breed: str(fd, 'breed') || null,
    birth_year: numOrNull(fd, 'birth_year'),
    color: str(fd, 'color') || null,
    years_at_stable: str(fd, 'years_at_stable') || null,
    where_now: str(fd, 'where_now') || null,
    achievements: str(fd, 'achievements') || null,
    story: str(fd, 'story') || null,
    image_url: str(fd, 'image_url') || null,
    image_alt: str(fd, 'image_alt') || null,
    featured: fd.get('featured') === 'on',
    position: numOrNull(fd, 'position') ?? 0,
    publish: str(fd, 'publish') || 'opublikowany',
  };

  const extendedRow = { ...baseRow, translations: parseTranslationsJson(fd), gallery, videos };

  async function persistLegend(row: Record<string, unknown>): Promise<string | null> {
    if (id) {
      const { error } = await supabase.from('legends').update(row).eq('id', id);
      if (error) throw error;
      return id;
    }
    const { data, error } = await supabase.from('legends').insert(row).select('id').single();
    if (error) throw error;
    return data.id as string;
  }

  function isLegendMissingColumn(e: unknown): boolean {
    const msg =
      e instanceof Error
        ? e.message
        : typeof e === 'object' && e !== null && typeof (e as { message?: unknown }).message === 'string'
          ? ((e as { message: string }).message as string)
          : String(e);
    return /column|schema cache|PGRST204|42703/i.test(msg);
  }

  let legendId = id;
  try {
    try {
      legendId = await persistLegend(extendedRow);
    } catch (e) {
      if (!isLegendMissingColumn(e)) throw e;
      legendId = await persistLegend(baseRow);
    }
  } catch (e) {
    console.error('[saveLegend]', e);
    const hintL = dbHint(e);
    return { ok: false, message: `Nie udało się zapisać legendy (${dbErr(e)}).${hintL ? ' ' + hintL : ''}` };
  }

  revalidatePath('/admin/legendy');
  revalidatePath('/legendy');
  revalidatePath(`/legendy/${slug}`);
  revalidatePath('/');
  // Bez redirect() — patrz saveHorse: klient sam przechodzi do edycji po `id`.
  return { ok: true, message: 'Legenda została zapisana.', id: legendId ?? undefined, slug };
}

export async function deleteLegend(id: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('legends').delete().eq('id', id);
  revalidatePath('/admin/legendy');
  revalidatePath('/legendy');
  revalidatePath('/');
}

export async function quickSetLegend(id: string, patch: Record<string, unknown>): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('legends').update(patch).eq('id', id);
  revalidatePath('/admin/legendy');
  revalidatePath('/legendy');
  revalidatePath('/');
}

'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { uniqueSlug } from '@/lib/slug';
import { dbErr, dbHint } from '@/lib/dbError';
import { isMissingColumnErr, parseTranslationsJson } from '@/lib/action-helpers';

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

export async function saveAlbum(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane.' };
  const supabase = await requireUser();

  const id = str(fd, 'id') || null;
  const title = str(fd, 'title');
  if (title.length < 2) return { ok: false, message: 'Podaj tytuł albumu.' };
  const slug = await uniqueSlug(supabase, 'albums', title, id);

  const albumRow = {
    title,
    slug,
    description: str(fd, 'description') || null,
    date: str(fd, 'date') || null,
    cover_url: str(fd, 'cover_url') || null,
    cover_alt: str(fd, 'cover_alt') || null,
    publish: str(fd, 'publish') || 'szkic',
    position: numOrNull(fd, 'position') ?? 0,
  };
  const fullAlbumRow = { ...albumRow, translations: parseTranslationsJson(fd) };

  async function persistAlbum(row: Record<string, unknown>): Promise<string | null> {
    if (id) {
      const { error } = await supabase.from('albums').update(row).eq('id', id);
      if (error) throw error;
      return id;
    }
    const { data, error } = await supabase.from('albums').insert(row).select('id').single();
    if (error) throw error;
    return data.id as string;
  }

  let albumId = id;
  try {
    try {
      albumId = await persistAlbum(Object.keys(fullAlbumRow.translations as object).length ? fullAlbumRow : albumRow);
    } catch (e) {
      // Stara baza bez kolumny translations (przed migracją 0005).
      if (!isMissingColumnErr(e)) throw e;
      albumId = await persistAlbum(albumRow);
    }

    const urls = fd.getAll('image_url').map(String).map((s) => s.trim()).filter(Boolean);
    const alts = fd.getAll('image_alt').map(String);
    await supabase.from('album_images').delete().eq('album_id', albumId);
    if (urls.length) {
      const rows = urls.map((url, i) => ({ album_id: albumId, url, alt: alts[i]?.trim() || title, position: i }));
      const { error } = await supabase.from('album_images').insert(rows);
      if (error) throw error;
    }
  } catch (e) {
    console.error('[saveAlbum]', e);
    const hint = dbHint(e);
    return { ok: false, message: `Nie udało się zapisać albumu (${dbErr(e)}).${hint ? ' ' + hint : ''}` };
  }

  revalidatePath('/admin/galeria');
  revalidatePath('/galeria');
  revalidatePath(`/galeria/${slug}`);
  revalidatePath('/');
  // Bez redirect() — patrz saveHorse: klient sam przechodzi do edycji po `id`.
  return { ok: true, message: 'Album został zapisany.', id: albumId ?? undefined, slug };
}

export async function deleteAlbum(id: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('albums').delete().eq('id', id);
  revalidatePath('/admin/galeria');
  revalidatePath('/galeria');
  revalidatePath('/');
}

export async function quickSetAlbum(id: string, patch: Record<string, unknown>): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('albums').update(patch).eq('id', id);
  revalidatePath('/admin/galeria');
  revalidatePath('/galeria');
  revalidatePath('/');
}

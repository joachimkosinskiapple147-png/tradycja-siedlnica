'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { uniqueSlug } from '@/lib/slug';
import { dbErr, dbHint } from '@/lib/dbError';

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

export async function saveOffer(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane.' };
  const supabase = await requireUser();

  const id = str(fd, 'id') || null;
  const title = str(fd, 'title');
  if (title.length < 2) return { ok: false, message: 'Podaj tytuł oferty.' };
  const slug = await uniqueSlug(supabase, 'offers', title, id);
  const benefits = fd.getAll('benefit').map(String).map((s) => s.trim()).filter(Boolean);

  const offerRow = {
    title,
    slug,
    excerpt: str(fd, 'excerpt') || null,
    body: str(fd, 'body') || null,
    image_url: str(fd, 'image_url') || null,
    image_alt: str(fd, 'image_alt') || null,
    price: str(fd, 'price') || null,
    benefits: benefits.length ? benefits : null,
    active: fd.get('active') === 'on',
    position: numOrNull(fd, 'position') ?? 0,
  };

  let offerId = id;
  try {
    if (id) {
      const { error } = await supabase.from('offers').update(offerRow).eq('id', id);
      if (error) throw error;
    } else {
      const { data, error } = await supabase.from('offers').insert(offerRow).select('id').single();
      if (error) throw error;
      offerId = data.id;
    }
  } catch (e) {
    console.error('[saveOffer]', e);
    const hint = dbHint(e);
    return { ok: false, message: `Nie udało się zapisać oferty (${dbErr(e)}).${hint ? ' ' + hint : ''}` };
  }

  revalidatePath('/admin/oferta');
  revalidatePath('/oferta');
  revalidatePath('/');
  // Bez redirect() — patrz saveHorse: klient sam przechodzi do edycji po `id`.
  return { ok: true, message: 'Oferta została zapisana.', id: offerId ?? undefined, slug };
}

export async function deleteOffer(id: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('offers').delete().eq('id', id);
  revalidatePath('/admin/oferta');
  revalidatePath('/oferta');
  revalidatePath('/');
}

export async function quickSetOffer(id: string, patch: Record<string, unknown>): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await requireUser();
  await supabase.from('offers').update(patch).eq('id', id);
  revalidatePath('/admin/oferta');
  revalidatePath('/oferta');
  revalidatePath('/');
}

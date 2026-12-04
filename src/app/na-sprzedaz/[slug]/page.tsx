import { notFound, redirect } from 'next/navigation';
import { getHorseBySlug } from '@/lib/data/queries';
import { isAdmin } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export default async function NaSprzedazDetailPage({ params }: { params: { slug: string } }) {
  let horse = await getHorseBySlug(params.slug);
  if (!horse && (await isAdmin())) {
    horse = await getHorseBySlug(params.slug, { preview: true });
  }
  if (!horse) notFound();
  redirect(`/konie/${horse.slug}`);
}

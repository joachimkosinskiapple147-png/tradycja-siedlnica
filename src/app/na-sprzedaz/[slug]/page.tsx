import { notFound, redirect } from 'next/navigation';
import { getHorseBySlug } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export default async function NaSprzedazDetailPage({ params }: { params: { slug: string } }) {
  const horse = await getHorseBySlug(params.slug);
  if (!horse) notFound();
  redirect(`/konie/${horse.slug}`);
}

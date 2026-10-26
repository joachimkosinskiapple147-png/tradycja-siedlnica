import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdminChrome, { AdminHeader } from '@/components/admin/AdminChrome';
import RiderForm from '@/components/admin/RiderForm';
import { requireAdmin } from '@/lib/supabase/admin';
import { getRiderById, getHorses } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export default async function EditRiderPage({ params, searchParams }: { params: { id: string }; searchParams?: { zapisano?: string } }) {
  await requireAdmin();
  const [rider, horses] = await Promise.all([
    getRiderById(params.id),
    getHorses({ includeUnpublished: true }),
  ]);
  if (!rider) notFound();

  return (
    <AdminChrome>
      <AdminHeader
        title={`Edytuj: ${rider.name}`}
        subtitle="Zmień dane jeźdźca"
        action={<Link href="/admin/jezdcy" className="btn-ghost">← Lista</Link>}
      />
      <div className="p-6 lg:p-10">
        {searchParams?.zapisano && (
          <p className="mb-6 border border-forest/40 bg-forest/5 px-4 py-3 text-sm text-forest">
            Zmiany zostały zapisane.{' '}
            <Link href={`/jezdcy/${rider.slug}`} target="_blank" className="underline">Zobacz podgląd →</Link>
          </p>
        )}
        <RiderForm rider={rider} horseOptions={horses.map((h) => ({ slug: h.slug, name: h.name }))} />
      </div>
    </AdminChrome>
  );
}

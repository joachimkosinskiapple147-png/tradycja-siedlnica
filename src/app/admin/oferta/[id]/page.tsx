import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getOfferById } from '@/lib/data/queries';
import { requireAdmin } from '@/lib/supabase/admin';
import AdminChrome, { AdminHeader } from '@/components/admin/AdminChrome';
import OfferForm from '@/components/admin/OfferForm';

export const dynamic = 'force-dynamic';

export default async function EditOfferPage({ params, searchParams }: { params: { id: string }; searchParams?: { zapisano?: string } }) {
  await requireAdmin();
  const offer = await getOfferById(params.id);
  if (!offer) notFound();

  return (
    <AdminChrome>
      <AdminHeader
        title={`Edytuj: ${offer.title}`}
        subtitle="Zmień dane oferty"
        action={<Link href="/admin/oferta" className="btn-ghost">← Lista</Link>}
      />
      <div className="p-6 lg:p-10">
        {searchParams?.zapisano && (
          <p className="mb-6 border border-forest/40 bg-forest/5 px-4 py-3 text-sm text-forest">
            Zmiany zostały zapisane.{' '}
            <Link href={`/oferta/${offer.slug}`} target="_blank" className="underline">Zobacz podgląd →</Link>
          </p>
        )}
        <OfferForm offer={offer} />
      </div>
    </AdminChrome>
  );
}

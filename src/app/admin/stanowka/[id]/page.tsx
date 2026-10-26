import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdminChrome, { AdminHeader } from '@/components/admin/AdminChrome';
import StallionForm from '@/components/admin/StallionForm';
import { requireAdmin } from '@/lib/supabase/admin';
import { getStallionById } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export default async function EditStallionPage({ params, searchParams }: { params: { id: string }; searchParams?: { zapisano?: string } }) {
  await requireAdmin();
  const stallion = await getStallionById(params.id);
  if (!stallion) notFound();

  return (
    <AdminChrome>
      <AdminHeader
        title={`Edytuj: ${stallion.name}`}
        subtitle="Zmień dane ogiera"
        action={<Link href="/admin/stanowka" className="btn-ghost">← Lista</Link>}
      />
      <div className="p-6 lg:p-10">
        {searchParams?.zapisano && (
          <p className="mb-6 border border-forest/40 bg-forest/5 px-4 py-3 text-sm text-forest">
            Zmiany zostały zapisane.{' '}
            <Link href={`/stanowka/${stallion.slug}`} target="_blank" className="underline">Zobacz podgląd →</Link>
          </p>
        )}
        <StallionForm stallion={stallion} />
      </div>
    </AdminChrome>
  );
}

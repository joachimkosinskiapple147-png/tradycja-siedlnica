import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdminChrome, { AdminHeader } from '@/components/admin/AdminChrome';
import LegendForm from '@/components/admin/LegendForm';
import { requireAdmin } from '@/lib/supabase/admin';
import { getLegendById } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export default async function EditLegendPage({ params, searchParams }: { params: { id: string }; searchParams?: { zapisano?: string } }) {
  await requireAdmin();
  const legend = await getLegendById(params.id);
  if (!legend) notFound();

  return (
    <AdminChrome>
      <AdminHeader
        title={`Edytuj: ${legend.name}`}
        subtitle="Zmień dane legendy"
        action={<Link href="/admin/legendy" className="btn-ghost">← Lista</Link>}
      />
      <div className="p-6 lg:p-10">
        {searchParams?.zapisano && (
          <p className="mb-6 border border-forest/40 bg-forest/5 px-4 py-3 text-sm text-forest">
            Zmiany zostały zapisane.{' '}
            <Link href={`/legendy/${legend.slug}`} target="_blank" className="underline">Zobacz podgląd →</Link>
          </p>
        )}
        <LegendForm legend={legend} />
      </div>
    </AdminChrome>
  );
}

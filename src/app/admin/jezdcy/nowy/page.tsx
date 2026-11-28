import Link from 'next/link';
import AdminChrome, { AdminHeader } from '@/components/admin/AdminChrome';
import RiderForm from '@/components/admin/RiderForm';

export const dynamic = 'force-dynamic';

export default async function NewRiderPage() {
  return (
    <AdminChrome>
      <AdminHeader
        title="Nowy jeździec"
        subtitle="Dodaj profil zespołu"
        action={<Link href="/admin/jezdcy" className="btn-ghost">← Wróć do listy</Link>}
      />
      <div className="p-6 lg:p-10">
        <RiderForm />
      </div>
    </AdminChrome>
  );
}

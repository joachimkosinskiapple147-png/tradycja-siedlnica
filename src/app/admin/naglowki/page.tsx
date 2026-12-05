import { getPageHeaders } from '@/lib/data/queries';
import AdminChrome, { AdminHeader } from '@/components/admin/AdminChrome';
import HeadersForm from '@/components/admin/HeadersForm';

export const dynamic = 'force-dynamic';

export default async function AdminHeadersPage() {
  const headers = await getPageHeaders();

  return (
    <AdminChrome>
      <AdminHeader title="Nagłówki podstron" subtitle="Zdjęcia na górze podstron: Konie, Stanówka, Na sprzedaż, Legendy, Kontakt, Nasza stajnia, Sukcesy" />
      <div className="space-y-8 p-6 lg:p-10">
        <HeadersForm headers={headers} />
      </div>
    </AdminChrome>
  );
}

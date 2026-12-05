import { LangLink } from '@/components/ui/LangLink';
import { getHorses, getPageHeaders } from '@/lib/data/queries';
import { buildMetadata } from '@/lib/seo';
import { PageSlim, EmptyState } from '@/components/ui/Primitives';
import HorseCard from '@/components/site/HorseCard';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';
import Reveal from '@/components/ui/Reveal';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const lang = getLang();
  const d = t(lang);
  return buildMetadata({ title: d.pages.sale.metaTitle, description: d.pages.sale.metaDesc, path: '/na-sprzedaz', lang });
}

export default async function NaSprzedazPage() {
  const lang = getLang();
  const d = t(lang);
  const [horses, headers] = await Promise.all([getHorses({ status: 'na_sprzedaz' }), getPageHeaders()]);
  const sorted = [...horses].sort((a, b) => a.position - b.position);

  return (
    <>
      <PageSlim
        eyebrow={d.pages.sale.eyebrow}
        title={d.pages.sale.metaTitle}
        crumbs={[{ name: d.pages.sale.metaTitle, path: '/na-sprzedaz' }]}
        bg={headers.na_sprzedaz.image_url}
      />

      <section className="bg-ivory py-section">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <span className="chip !border-brass/40 !text-brass-deep">{d.pages.sale.count(sorted.length)}</span>
            <LangLink href="/konie" className="chip transition-colors hover:!border-navy hover:!text-navy">{d.pages.sale.allHorses}</LangLink>
            <LangLink href="/stanowka" className="chip transition-colors hover:!border-navy hover:!text-navy">{d.nav.stallions} →</LangLink>
          </div>
          {sorted.length === 0 ? (
            <EmptyState
              title={d.pages.sale.emptyTitle}
              message={d.pages.sale.emptyMsg}
              action={{ label: d.pages.contact.metaTitle, href: '/kontakt' }}
            />
          ) : (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {sorted.map((h, i) => (
                <Reveal key={h.id} delay={(i % 3) * 80}>
                  <HorseCard horse={h} priority={i < 3} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

import { getPageHeaders, getStallions } from '@/lib/data/queries';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';
import { buildMetadata } from '@/lib/seo';
import { PageSlim, EmptyState } from '@/components/ui/Primitives';
import StallionCard from '@/components/site/StallionCard';
import Reveal from '@/components/ui/Reveal';

export const dynamic = 'force-dynamic';
export async function generateMetadata() {
  const lang = getLang();
  const d = t(lang);
  return buildMetadata({ title: d.pages.stallions.metaTitle, description: d.pages.stallions.metaDesc, path: '/stanowka', lang });
}

export default async function StanowkaPage() {
  const lang = getLang();
  const d = t(lang);
  const [list, headers] = await Promise.all([getStallions(), getPageHeaders()]);
  return (
    <>
      <PageSlim eyebrow={d.home.stallionsEyebrow} title={d.home.stallionsTitle}
        crumbs={[{ name: d.home.stallionsTitle, path: '/stanowka' }]}
        bg={headers.stanowka.image_url} />
      <section className="bg-ivory py-section">
        <div className="shell">
          <div className="card-app mb-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex flex-wrap gap-2">
              <span className="chip">🐴 {d.pages.stallions.count(list.length)}</span>
              <span className="chip">{d.home.stallionsSeason}</span>
            </div>
            <a href="tel:+48881293333" className="btn-brass !py-2.5">{d.pages.stallions.askCovering} →</a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
            {list.map((s, i) => (<Reveal key={s.id} delay={(i % 3) * 70}><StallionCard stallion={s} lang={lang} /></Reveal>))}
          </div>
          {list.length === 0 && (
            <EmptyState
              title={d.pages.stallions.emptyTitle}
              message={d.pages.stallions.emptyMsg}
              action={{ label: d.pages.stallions.callAction, href: 'tel:+48508318339' }}
            />
          )}
          <p className="mt-6 rounded-2xl border border-navy/10 bg-cream p-4 text-center text-[0.86rem] font-medium text-charcoal/70">
            {d.home.stallionsContact} · {d.home.stallionsSeason} · {d.pages.stallions.docs}
          </p>
        </div>
      </section>
    </>
  );
}

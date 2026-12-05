import { getPageHeaders, getTimeline } from '@/lib/data/queries';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';
import { buildMetadata } from '@/lib/seo';
import { PageHero, EmptyState } from '@/components/ui/Primitives';
import { Timeline } from '@/components/site/Cards';
import Reveal from '@/components/ui/Reveal';

export async function generateMetadata() {
  const lang = getLang();
  const d = t(lang);
  return buildMetadata({ title: d.pages.successesMeta.metaTitle, description: d.pages.successesMeta.metaDesc, path: '/sukcesy', lang });
}

export const dynamic = 'force-dynamic';

export default async function SuccessPage() {
  const lang = getLang();
  const d = t(lang);
  const [timeline, headers] = await Promise.all([getTimeline(), getPageHeaders()]);
  return (
    <>
      <PageHero
        eyebrow={d.home.successEyebrow}
        title={d.home.successTitle}
        intro={d.home.successIntro}
        image={headers.sukcesy.image_url || '/images/weronika/mistrzyni.webp'}
        imageAlt={headers.sukcesy.image_alt || 'Weronika Kosińska z szarfą Halowej Mistrzyni Polski w skokach'}
        crumbs={[{ name: d.home.successTitle, path: '/sukcesy' }]}
      />
      <section className="bg-ivory py-section">
        <div className="shell">
          {timeline.length === 0 ? (
            <EmptyState
              title={d.pages.successesMeta.emptyTitle}
              message={d.pages.successesMeta.emptyMsg}
              action={{ label: d.pages.successesMeta.backHome, href: '/' }}
            />
          ) : (
            <Reveal>
              <Timeline entries={timeline} />
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}

import { getPageHeaders, getTimeline } from '@/lib/data/queries';
import { buildMetadata } from '@/lib/seo';
import { PageHero, EmptyState } from '@/components/ui/Primitives';
import { Timeline } from '@/components/site/Cards';
import Reveal from '@/components/ui/Reveal';

export const metadata = buildMetadata({
  title: 'Sukcesy',
  description:
    'Sportowe sukcesy stajni Tradycja Siedlnica — medale, finały i wychowankowie naszej hodowli.',
  path: '/sukcesy',
});

export const dynamic = 'force-dynamic';

export default async function SuccessPage() {
  const [timeline, headers] = await Promise.all([getTimeline(), getPageHeaders()]);
  return (
    <>
      <PageHero
        eyebrow="Wyniki"
        title="Sportowe sukcesy"
        intro="Medale, finały i wychowankowie naszej hodowli — efekty codziennej, spokojnej pracy."
        image={headers.sukcesy.image_url || '/images/weronika/mistrzyni.webp'}
        imageAlt={headers.sukcesy.image_alt || 'Weronika Kosińska z szarfą Halowej Mistrzyni Polski w skokach'}
        crumbs={[{ name: 'Sukcesy', path: '/sukcesy' }]}
      />
      <section className="bg-ivory py-section">
        <div className="shell">
          {timeline.length === 0 ? (
            <EmptyState
              title="Brak sukcesów"
              message="Nasze wyniki pojawią się wkrótce."
              action={{ label: 'Wróć na stronę główną', href: '/' }}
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

import { getRiders } from '@/lib/data/queries';
import { buildMetadata } from '@/lib/seo';
import { PageHero, EmptyState } from '@/components/ui/Primitives';
import RiderCard from '@/components/site/RiderCard';
import Reveal from '@/components/ui/Reveal';

export const dynamic = 'force-dynamic';
export const metadata = buildMetadata({ title: 'Jeźdźcy', description: 'Zespół jeźdźców stajni Tradycja Siedlnica — trenerzy, zawodnicy i instruktorzy.', path: '/jezdcy' });

export default async function RidersPage() {
  const riders = await getRiders();
  return (
    <>
      <PageHero eyebrow="Zespół" title="Jeźdźcy" intro="Ludzie, którzy codziennie pracują z naszymi końmi — od hodowli po sport. Kliknij profil, by poznać historię jeźdźca."
        image="/images/full/lonzowanie-lekcja.webp" imageAlt="Jeźdźcy stajni Tradycja Siedlnica"
        crumbs={[{ name: 'Jeźdźcy', path: '/jezdcy' }]} />
      <section className="bg-ivory py-section">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <span className="chip !border-brass/40 !text-brass-deep">Jeźdźcy · {riders.length === 0 ? 'zespół już wkrótce' : `${riders.length}`}</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {riders.map((r, i) => (<Reveal key={r.id} delay={(i % 4) * 90}><RiderCard rider={r} priority={i < 4} /></Reveal>))}
          </div>
          {riders.length === 0 && (
            <EmptyState
              title="Zespół już wkrótce"
              message="Profile jeźdźców są w przygotowaniu. Zadzwoń lub napisz — chętnie opowiemy o naszym zespole."
              action={{ label: 'Kontakt', href: '/kontakt' }}
            />
          )}
        </div>
      </section>
    </>
  );
}

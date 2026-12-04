import Link from 'next/link';
import { getHorses } from '@/lib/data/queries';
import { buildMetadata } from '@/lib/seo';
import { PageHero, EmptyState } from '@/components/ui/Primitives';
import HorseCard from '@/components/site/HorseCard';
import Reveal from '@/components/ui/Reveal';

export const dynamic = 'force-dynamic';

export const metadata = buildMetadata({
  title: 'Na sprzedaż',
  description: 'Konie na sprzedaż z hodowli Tradycja Siedlnica — aktualna oferta.',
  path: '/na-sprzedaz',
});

export default async function NaSprzedazPage() {
  const horses = await getHorses({ status: 'na_sprzedaz' });
  const sorted = [...horses].sort((a, b) => a.position - b.position);

  return (
    <>
      <PageHero
        eyebrow="Oferta"
        title="Na sprzedaż"
        intro="Aktualna oferta koni na sprzedaż — sportowe i rekreacyjne z własnej hodowli."
        image="/images/full/cyprian-sylwetka.webp"
        imageAlt="Konie na sprzedaż — Tradycja Siedlnica"
        crumbs={[{ name: 'Na sprzedaż', path: '/na-sprzedaz' }]}
      />

      <section className="bg-ivory py-section">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <span className="chip !border-brass/40 !text-brass-deep">Liczba koni: {sorted.length}</span>
            <Link href="/konie" className="chip transition-colors hover:!border-navy hover:!text-navy">Wszystkie konie</Link>
            <Link href="/stanowka" className="chip transition-colors hover:!border-navy hover:!text-navy">Stanówka →</Link>
          </div>
          {sorted.length === 0 ? (
            <EmptyState
              title="Aktualnie brak koni na sprzedaż"
              message="Zadzwoń lub napisz — często wiemy o koniach przed publikacją oferty."
              action={{ label: 'Kontakt', href: '/kontakt' }}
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

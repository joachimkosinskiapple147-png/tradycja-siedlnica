import Link from 'next/link';
import { getHorses } from '@/lib/data/queries';
import { buildMetadata } from '@/lib/seo';
import { PageHero, EmptyState } from '@/components/ui/Primitives';
import HorseCard from '@/components/site/HorseCard';
import Reveal from '@/components/ui/Reveal';

export const dynamic = 'force-dynamic';

export const metadata = buildMetadata({
  title: 'Konie',
  description:
    'Katalog koni z hodowli Tradycja Siedlnica — konie sportowe, rekreacyjne i materiał hodowlany.',
  path: '/konie',
});

const PER_PAGE = 9;

export default async function HorsesPage({
  searchParams,
}: {
  searchParams: Record<string, string | undefined>;
}) {
  const all = await getHorses();
  const sorted = [...all].sort((a, b) => Number(b.featured) - Number(a.featured) || a.position - b.position);

  const page = Math.max(1, Number(searchParams.strona ?? 1) || 1);
  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const pageItems = sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      <PageHero
        eyebrow="Katalog"
        title="Konie"
        intro="Konie z własnej hodowli — sportowe, rekreacyjne i materiał hodowlany. Zapraszamy na prezentację na miejscu."
        image="/images/full/cyprian-sylwetka.webp"
        imageAlt="Koń na sprzedaż w stajni Tradycja Siedlnica"
        crumbs={[{ name: 'Konie', path: '/konie' }]}
      />

      <section className="bg-ivory py-section">
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <span className="chip !border-brass/40 !text-brass-deep">Liczba koni: {sorted.length}</span>
          </div>
          {pageItems.length === 0 ? (
            <EmptyState
              title="Brak koni w katalogu"
              message="Skontaktuj się z nami — chętnie pomożemy dobrać konia."
              action={{ label: 'Kontakt', href: '/kontakt' }}
            />
          ) : (
            <>
              <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {pageItems.map((h, i) => (
                  <Reveal key={h.id} delay={(i % 3) * 80}>
                    <HorseCard horse={h} priority={i < 3} />
                  </Reveal>
                ))}
              </div>

              {totalPages > 1 && (
                <nav aria-label="Paginacja" className="mt-16 flex items-center justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <Link
                      key={p}
                      href={p === 1 ? '/konie' : `/konie?strona=${p}`}
                      aria-current={p === page ? 'page' : undefined}
                      className={
                        p === page
                          ? 'inline-flex h-11 w-11 items-center justify-center bg-navy text-ivory'
                          : 'inline-flex h-11 w-11 items-center justify-center border border-navy/20 text-navy hover:bg-navy hover:text-ivory'
                      }
                    >
                      {p}
                    </Link>
                  ))}
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

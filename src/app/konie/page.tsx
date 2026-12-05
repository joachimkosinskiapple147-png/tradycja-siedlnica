import { LangLink } from '@/components/ui/LangLink';
import { getHorses, getHorseFilterOptions, getPageHeaders } from '@/lib/data/queries';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';
import { buildMetadata } from '@/lib/seo';
import { PageSlim, EmptyState } from '@/components/ui/Primitives';
import HorseCard from '@/components/site/HorseCard';
import HorseFilters from '@/components/site/HorseFilters';
import Reveal from '@/components/ui/Reveal';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const lang = getLang();
  const d = t(lang);
  return buildMetadata({ title: d.pages.horsesMeta.title, description: d.pages.horsesMeta.desc, path: '/konie', lang });
}

const PER_PAGE = 9;

export default async function HorsesPage({
  searchParams,
}: {
  searchParams: Record<string, string | undefined>;
}) {
  // Spójność z panelem: Konie = wszystkie OPUBLIKOWANE (każdy status).
  // Na sprzedaż = tylko status na_sprzedaz (osobna zakładka /na-sprzedaz).
  const all = await getHorses();
  const { breeds, disciplines } = getHorseFilterOptions(all);
  const headers = await getPageHeaders();
  const lang = getLang();
  const d = t(lang);
  const filtered = await getHorses({
    status: searchParams.status,
    sex: searchParams.sex,
    breed: searchParams.breed,
    discipline: searchParams.discipline,
    search: searchParams.search,
  });

  const sort = searchParams.sort ?? '';
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'name') return a.name.localeCompare(b.name, lang);
    if (sort === 'new') return (b.birth_year ?? 0) - (a.birth_year ?? 0);
    if (sort === 'old') return (a.birth_year ?? 9999) - (b.birth_year ?? 9999);
    return Number(b.featured) - Number(a.featured) || a.position - b.position;
  });

  const hasFilters = Boolean(
    searchParams.status || searchParams.sex || searchParams.breed ||
    searchParams.discipline || searchParams.search || searchParams.sort
  );

  const page = Math.max(1, Number(searchParams.strona ?? 1) || 1);
  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = sorted.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <>
      <PageSlim
        eyebrow={d.pages.horses.eyebrow}
        title={d.pages.horses.title}
        crumbs={[{ name: d.pages.horses.title, path: '/konie' }]}
        bg={headers.konie.image_url}
      />

      <HorseFilters breeds={breeds} disciplines={disciplines} total={sorted.length} lang={lang} />

      <div className="border-b border-navy/12 bg-cream">
        <div className="shell-wide flex flex-wrap items-center justify-center gap-2 py-3.5">
          <LangLink href="/konie" className="chip !border-navy !bg-navy !text-ivory">{d.pages.horses.sportHorses}</LangLink>
          <LangLink href="/na-sprzedaz" className="chip transition-colors hover:!border-navy hover:!text-navy">{d.pages.horses.forSale} →</LangLink>
          <LangLink href="/stanowka" className="chip transition-colors hover:!border-navy hover:!text-navy">{d.pages.horses.stallions} →</LangLink>
        </div>
      </div>

      <section className="bg-ivory py-section">
        <div className="shell">
          {pageItems.length === 0 ? (
            <EmptyState
              title={hasFilters ? d.pages.horses.emptyFiltered : d.pages.horses.emptyCatalog}
              message={hasFilters ? d.pages.horses.emptyFilteredMsg : d.pages.horses.emptyCatalogMsg}
              action={{ label: d.pages.horses.contactAction, href: '/kontakt' }}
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
                <nav aria-label={d.pages.horses.pagination} className="mt-16 flex items-center justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                    <LangLink
                      key={pg}
                      href={pg === 1 ? '/konie' : `/konie?strona=${pg}`}
                      aria-current={pg === safePage ? 'page' : undefined}
                      className={
                        pg === safePage
                          ? 'inline-flex h-11 w-11 items-center justify-center bg-navy text-ivory'
                          : 'inline-flex h-11 w-11 items-center justify-center border border-navy/20 text-navy hover:bg-navy hover:text-ivory'
                      }
                    >
                      {pg}
                    </LangLink>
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

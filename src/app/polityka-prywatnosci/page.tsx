import { buildMetadata } from '@/lib/seo';
import { getSiteSettings } from '@/lib/data/queries';
import { Breadcrumbs } from '@/components/ui/Primitives';
import { SITE } from '@/lib/constants';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const lang = getLang();
  const d = t(lang);
  return buildMetadata({ title: d.pages.privacy.metaTitle, description: d.pages.privacy.metaDesc, path: '/polityka-prywatnosci', lang });
}

export default async function PrivacyPage() {
  const lang = getLang();
  const d = t(lang);
  const settings = await getSiteSettings();
  return (
    <article className="bg-ivory pt-[76px]">
      <div className="border-b border-navy/10 bg-cream">
        <div className="shell py-8">
          <Breadcrumbs items={[{ name: d.pages.privacy.metaTitle, path: '/polityka-prywatnosci' }]} />
          <h1 className="mt-6 text-display-lg font-light text-navy">{d.pages.privacy.metaTitle}</h1>
        </div>
      </div>

      <div className="shell py-section">
        <div className="mx-auto max-w-prose2">
          <div className="mb-8 border border-brass/40 bg-brass/5 px-5 py-4 text-sm text-charcoal/80">
            <strong>{d.pages.privacy.draftTitle}</strong> {d.pages.privacy.draftText}
          </div>

          <div className="prose-lux space-y-6">
            {d.pages.privacy.sections.map((s, i) => (
              <section key={i}>
                <h2 className="font-display text-2xl text-navy">{s.h}</h2>
                <p>{s.p(settings.email, settings.phone, SITE.legalName)}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

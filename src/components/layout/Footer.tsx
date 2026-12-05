import { LangLink } from '@/components/ui/LangLink';
import Image from 'next/image';
import { SITE } from '@/lib/constants';
import { navItems } from '@/lib/dict';
import type { Lang } from '@/lib/lang';
import { t } from '@/lib/dict';
import type { SiteSettings } from '@/lib/types';

const SOCIAL_LABEL: Record<string, string> = {
  social_facebook: 'Facebook',
  social_instagram: 'Instagram',
  social_youtube: 'YouTube',
};

export default function Footer({ settings, lang }: { settings: SiteSettings; lang: Lang }) {
  const d = t(lang);
  const items = navItems(lang, { showGallery: settings.show_gallery, showSuccess: settings.show_success });
  const socialLinks = (['social_facebook', 'social_instagram', 'social_youtube'] as const)
    .map((key) => ({ key, url: settings[key] }))
    .filter((s) => s.url);

  return (
    <footer className="bg-navy text-ivory/80">
      <div className="shell-wide grid gap-8 py-10 md:grid-cols-12 md:py-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/brand/logo-mark-cream.png"
              alt=""
              width={52}
              height={52}
              className="h-12 w-12 rounded-full"
            />
            <div className="leading-none text-ivory">
              <div className="font-display text-xl font-semibold">Tradycja Siedlnica</div>
              <div className="mt-1 text-[0.62rem] uppercase tracking-eyebrow text-brass-soft">
                Sylwester Kosiński · {d.footer.since} {SITE.foundedYear}
              </div>
            </div>
          </div>
          <p className="prose-lux mt-6 max-w-sm text-ivory/70">{settings.footer_text}</p>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-[0.68rem] uppercase tracking-eyebrow text-brass-soft">{d.footer.nav}</h2>
          <ul className="mt-5 space-y-2.5">
            {items.map((item) => (
              <li key={item.href}>
                <LangLink href={item.href} className="link-underline text-ivory/80 hover:text-ivory">
                  {item.label}
                </LangLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-[0.68rem] uppercase tracking-eyebrow text-brass-soft">{d.footer.contact}</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={`tel:${settings.phone_href}`} className="link-underline font-display text-2xl text-ivory">
                {settings.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className="link-underline break-all text-ivory/80 hover:text-ivory">
                {settings.email}
              </a>
            </li>
            <li className="text-ivory/70">{settings.address_label}</li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-[0.68rem] uppercase tracking-eyebrow text-brass-soft">{d.footer.social}</h2>
          {socialLinks.length > 0 ? (
            <ul className="mt-5 space-y-2.5 text-ivory/80">
              {socialLinks.map((s) => (
                <li key={s.key}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-ivory">
                    {SOCIAL_LABEL[s.key]}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-[0.72rem] leading-relaxed text-ivory/45">
              {d.footer.socialEmpty}
            </p>
          )}
        </div>
      </div>

      <div className="overflow-hidden px-3 pt-4" aria-hidden="true">
        <div className="footer-giant text-center">TRADYCJA</div>
      </div>

      <div className="border-t border-ivory/12">
        <div className="shell-wide flex flex-col items-center justify-between gap-3 py-6 text-[0.72rem] text-ivory/55 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.legalName}. {d.footer.rights}</p>
          <div className="flex items-center gap-5">
            <LangLink href="/polityka-prywatnosci" className="hover:text-ivory/80">{d.footer.privacy}</LangLink>
            <LangLink href="/kontakt" className="hover:text-ivory/80">{d.nav.contact}</LangLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

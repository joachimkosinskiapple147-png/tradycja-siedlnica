import { LangLink } from '@/components/ui/LangLink';
import Image from 'next/image';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';

export default function NotFound() {
  const lang = getLang();
  const d = t(lang);
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-navy text-ivory">
      <Image src="/images/weronika/jezioro.webp" alt="" fill sizes="100vw" className="object-cover opacity-25" />
      <div className="relative z-10 px-6 text-center">
        <span className="eyebrow eyebrow--center justify-center text-brass-soft">{d.pages.notFound.error}</span>
        <h1 className="mt-6 font-display text-display-xl font-light text-shadow-hero">{d.pages.notFound.title}</h1>
        <p className="prose-lux mx-auto mt-5 text-ivory/80">
          {d.pages.notFound.text}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LangLink href="/" className="btn-brass">{d.pages.notFound.home}</LangLink>
          <LangLink href="/konie" className="btn-ghost-light">{d.home.seeHorses}</LangLink>
        </div>
      </div>
    </section>
  );
}

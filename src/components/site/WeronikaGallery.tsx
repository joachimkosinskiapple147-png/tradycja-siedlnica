'use client';

import { useState } from 'react';
import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import Lightbox, { type LightboxImage } from '@/components/ui/Lightbox';
import { SectionHeader } from '@/components/ui/Primitives';
import { cn } from '@/lib/utils';

type Pic = LightboxImage & { span?: string; ratio?: string };

/** Skoki — dynamika, kurz, emocje trybun. */
const SPORT: Pic[] = [
  { url: '/images/weronika/skok-flagi.webp', alt: 'Weronika Kosińska na gniadym koniu w skoku na tle flag — Rumunia, Polska', caption: 'Skok na tle flag · pełne skupienie', span: 'row-span-2', ratio: 'aspect-[3/4]' },
  { url: '/images/weronika/hero-folk.webp', alt: 'Siwy koń w skoku nad przeszkodą w ludowe wzory', caption: 'Lot nad ludową przeszkodą', span: 'sm:col-span-2', ratio: 'aspect-[16/10]' },
  { url: '/images/weronika/hero-blekit.webp', alt: 'Weronika Kosińska na siwym koniu w skoku, błękitny czaprak', caption: 'Perfekcyjny złożenie w locie', ratio: 'aspect-[3/2]' },
  { url: '/images/weronika/skok-czerwien.webp', alt: 'Weronika w czerwonym fraku przytulona do szyi gniadego konia w skoku', caption: 'Zaufanie w czerwonym fraku', ratio: 'aspect-[3/2]' },
  { url: '/images/weronika/hero-pko.webp', alt: 'Skok na hali Cavaliada nad przeszkodą PKO Bank Polski', caption: 'Cavaliada · hala pełna ludzi', ratio: 'aspect-[3/2]' },
  { url: '/images/weronika/hero-pomorskie.webp', alt: 'Skok na hali — Samorząd Województwa Pomorskiego', caption: 'Faza lotu · technika', ratio: 'aspect-[3/2]' },
];

/** Emocje — bliskość, zwycięstwo, duma. */
const EMOCJE: Pic[] = [
  { url: '/images/weronika/czulosc.webp', alt: 'Weronika głaszcze gniadego konia po chrapach', caption: 'Czułość po treningu', ratio: 'aspect-[4/3]' },
  { url: '/images/weronika/silesia-rozeta.webp', alt: 'Biały koń z rozetą Silesia Equestrian, Weronika głaszcze szyję', caption: 'Rozeta Silesia Equestrian', ratio: 'aspect-[4/3]' },
  { url: '/images/weronika/mistrzyni.webp', alt: 'Weronika z szarfą Halowej Mistrzyni Polski w skokach na gniadym koniu', caption: 'Halowa Mistrzyni Polski', ratio: 'aspect-[4/3]' },
  { url: '/images/weronika/flaga-czerwona.webp', alt: 'Weronika w czerwonym fraku z orzełkiem na gniadym koniu', caption: 'Reprezentacja Polski', ratio: 'aspect-[4/3]' },
  { url: '/images/weronika/trener-zielony.webp', alt: 'Siwy koń i trener przy zieleni — codzienna praca', caption: 'Codzienna praca u podstaw', ratio: 'aspect-[4/3]' },
  { url: '/images/weronika/powrot.webp', alt: 'Weronika w czerwonym fraku od tyłu na gniadym koniu', caption: 'Powrót po przejeździe', ratio: 'aspect-[4/3]' },
  { url: '/images/weronika/silesia-derka.webp', alt: 'Weronika w honorowej rundzie w derce Silesia Equestrian Jakubowice 2023', caption: 'Runda honorowa · Jakubowice', ratio: 'aspect-[4/3]' },
  { url: '/images/weronika/jezioro.webp', alt: 'Weronika na kasztanowym koniu nad jeziorem w zieleni', caption: 'Odpoczynek nad wodą', ratio: 'aspect-[4/3]' },
];

function Grid({ pics, start, onOpen }: { pics: Pic[]; start: number; onOpen: (i: number) => void }) {
  return (
    <div className="grid auto-rows-[minmax(0,auto)] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
      {pics.map((p, k) => (
        <Reveal key={p.url} delay={(k % 4) * 70} className={cn(p.span)}>
          <button
            type="button"
            onClick={() => onOpen(start + k)}
            className="weronika-frame shine group block w-full text-left"
            aria-label={`Powiększ: ${p.alt}`}
          >
            <span className={cn('relative block w-full overflow-hidden', p.ratio ?? 'aspect-[4/3]')}>
              <Image
                src={p.url}
                alt={p.alt}
                fill
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                className="object-cover"
                loading="lazy"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" aria-hidden="true" />
              {p.caption && (
                <span className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                  <span className="chip-photo">{p.caption}</span>
                </span>
              )}
            </span>
          </button>
        </Reveal>
      ))}
    </div>
  );
}

export default function WeronikaGallery() {
  const all: LightboxImage[] = [...SPORT, ...EMOCJE];
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <section className="bg-navy py-section text-ivory" aria-label="Weronika w sporcie">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="eyebrow eyebrow--light">Sport · skoki przez przeszkody</span>
                <h2 className="mt-3 font-display text-display-md font-semibold !text-ivory text-shadow-hero">
                  Weronika w akcji
                </h2>
                <p className="mt-2 max-w-xl text-[0.95rem] font-medium leading-relaxed text-ivory/90 text-shadow-soft">
                  Faza lotu, dynamika, pełne skupienie — od hal Cavaliady po trawiaste parkury.
                  Kliknij zdjęcie, żeby zobaczyć je w pełnym ekranie.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="chip !border-ivory/25 !bg-ivory/10 !text-ivory/90">14 oryginalnych kadrów</span>
                <span className="chip !border-brass/50 !bg-brass/20 !text-brass-soft">bez retuszu twarzy</span>
              </div>
            </div>
          </Reveal>
          <div className="mt-7">
            <Grid pics={SPORT} start={0} onOpen={setIndex} />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-section" aria-label="Emocje i codzienność">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="Bliskość i zwycięstwa"
              title="Emocje, które zostają"
              index="03"
              intro="Rozety, szarfy mistrzowskie i ciche chwile po treningu — bo wielka stajnia to przede wszystkim więź człowieka z koniem."
            />
          </Reveal>
          <div className="mt-7">
            <Grid pics={EMOCJE} start={SPORT.length} onOpen={setIndex} />
          </div>
        </div>
      </section>

      <Lightbox images={all} index={index} onClose={() => setIndex(null)} />
    </>
  );
}

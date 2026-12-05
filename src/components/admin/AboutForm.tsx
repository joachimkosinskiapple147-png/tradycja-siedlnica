'use client';

import { useState } from 'react';
import { useFormState } from 'react-dom';
import type { AboutContent, AboutPhoto } from '@/lib/types';
import { saveAboutContent } from '@/actions/content';
import { SubmitButton } from '@/components/site/FormBits';
import SingleImageField from '@/components/admin/SingleImageField';

const inputCls =
  'w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-brass';
const labelCls = 'block text-[0.7rem] uppercase tracking-wide2 text-charcoal/60';

export default function AboutForm({ about }: { about: AboutContent }) {
  const [state, action] = useFormState(saveAboutContent, { ok: false, message: '' });
  const [introImage, setIntroImage] = useState({ url: about.intro_image_url ?? '', alt: about.intro_image_alt ?? '' });
  const [values, setValues] = useState(about.values ?? []);
  const [obiekty, setObiekty] = useState<AboutPhoto[]>(about.obiekty ?? []);

  const setPhoto = (i: number, patch: Partial<AboutPhoto>) =>
    setObiekty(obiekty.map((p, k) => (k === i ? { ...p, ...patch } : p)));

  return (
    <form action={action} className="space-y-4">
      {state.message && (
        <p className={`border px-4 py-3 text-sm ${state.ok ? 'border-forest/40 bg-forest/5 text-forest' : 'border-red-300 bg-red-50 text-red-700'}`}>
          {state.message}
        </p>
      )}
      <input type="hidden" name="intro_image_url" value={introImage.url} />
      <input type="hidden" name="intro_image_alt" value={introImage.alt} />
      {values.map((v, i) => (
        <span key={i}>
          <input type="hidden" name="value_title" value={v.t} />
          <input type="hidden" name="value_desc" value={v.d} />
        </span>
      ))}
      {obiekty.map((p, i) => (
        <span key={i}>
          <input type="hidden" name="obiekty_url" value={p.url} />
          <input type="hidden" name="obiekty_alt" value={p.alt} />
        </span>
      ))}

      <label className="block space-y-1.5">
        <span className={labelCls}>Opis stajni (sekcja „Kim jesteśmy”)</span>
        <textarea name="intro_text" rows={8} defaultValue={about.intro_text} className={inputCls} />
        <span className="block text-[0.72rem] text-charcoal/50">Wskazówka: pusty wiersz rozdziela akapity.</span>
      </label>

      <SingleImageField
        label="Zdjęcie obok opisu"
        url={introImage.url}
        alt={introImage.alt}
        onUrlChange={(url) => setIntroImage((h) => ({ ...h, url }))}
        onAltChange={(alt) => setIntroImage((h) => ({ ...h, alt }))}
        folder="nasza-stajnia/wstep"
      />

      <div className="space-y-2 border-t border-navy/10 pt-4">
        <span className={labelCls}>Wartości (filozofia pracy — 4 kafle)</span>
        {values.map((v, i) => (
          <div key={i} className="flex items-start gap-2">
            <div className="flex-1 space-y-2">
              <input
                value={v.t}
                onChange={(e) => setValues(values.map((r, k) => (k === i ? { ...r, t: e.target.value } : r)))}
                placeholder="Tytuł, np. Szacunek do konia"
                className={inputCls}
              />
              <textarea
                value={v.d}
                onChange={(e) => setValues(values.map((r, k) => (k === i ? { ...r, d: e.target.value } : r)))}
                placeholder="Opis wartości"
                rows={2}
                className={inputCls}
              />
            </div>
            <button type="button" onClick={() => setValues(values.filter((_, k) => k !== i))} aria-label="Usuń wartość" className="shrink-0 rounded-sm border border-red-300 px-2.5 py-2 text-xs text-red-600 hover:bg-red-50">×</button>
          </div>
        ))}
        <button type="button" onClick={() => setValues([...values, { t: '', d: '' }])} className="btn-ghost">+ Dodaj wartość</button>
      </div>

      <div className="space-y-3 border-t border-navy/10 pt-4">
        <span className={labelCls}>Pasek „Obiekty i otoczenie” (zdjęcia na stronie)</span>
        {obiekty.map((p, i) => (
          <div key={i} className="flex items-start gap-2 border border-navy/10 bg-cream/60 p-3">
            <div className="flex-1">
              <SingleImageField
                label={`Zdjęcie ${i + 1}`}
                url={p.url}
                alt={p.alt}
                onUrlChange={(url) => setPhoto(i, { url })}
                onAltChange={(alt) => setPhoto(i, { alt })}
                folder="nasza-stajnia/obiekty"
              />
            </div>
            <button type="button" onClick={() => setObiekty(obiekty.filter((_, k) => k !== i))} aria-label="Usuń zdjęcie" className="shrink-0 rounded-sm border border-red-300 px-2.5 py-2 text-xs text-red-600 hover:bg-red-50">×</button>
          </div>
        ))}
        <button type="button" onClick={() => setObiekty([...obiekty, { url: '', alt: '' }])} className="btn-ghost">+ Dodaj zdjęcie</button>
      </div>

      <SubmitButton label="Zapisz opis stajni" />
    </form>
  );
}

'use client';

import { useState } from 'react';
import { useFormState } from 'react-dom';
import type { PageHeaders, PageHeadersKey } from '@/lib/types';
import { savePageHeaders } from '@/actions/content';
import { SubmitButton } from '@/components/site/FormBits';
import SingleImageField from '@/components/admin/SingleImageField';

const SLOTS: { key: PageHeadersKey; label: string; hint: string }[] = [
  { key: 'konie', label: 'Konie', hint: 'Delikatne tło nad katalogiem koni' },
  { key: 'stanowka', label: 'Stanówka', hint: 'Delikatne tło nad ogierami' },
  { key: 'na_sprzedaz', label: 'Na sprzedaż', hint: 'Delikatne tło nad ofertą' },
  { key: 'legendy', label: 'Legendy', hint: 'Delikatne tło nad legendami' },
  { key: 'kontakt', label: 'Kontakt', hint: 'Delikatne tło nad kontaktem' },
  { key: 'nasza_stajnia', label: 'Nasza stajnia', hint: 'Duże zdjęcie na samej górze strony' },
  { key: 'sukcesy', label: 'Sukcesy', hint: 'Duże zdjęcie na samej górze strony' },
];

const DEFAULT_SLOTS = Object.fromEntries(SLOTS.map((s) => [s.key, true]));

export default function HeadersForm({ headers }: { headers: PageHeaders }) {
  const [state, action] = useFormState(savePageHeaders, { ok: false, message: '' });
  const [slots, setSlots] = useState<PageHeaders>(headers);
  const raw = headers as unknown as Record<string, unknown>;
  const [altEn, setAltEn] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      (Object.keys(DEFAULT_SLOTS) as PageHeadersKey[]).map((k) => [
        k,
        (raw.en as Record<string, { image_alt?: unknown }> | undefined)?.[k]?.image_alt ?? '',
      ])
    ) as Record<string, string>
  );
  const [altDe, setAltDe] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      (Object.keys(DEFAULT_SLOTS) as PageHeadersKey[]).map((k) => [
        k,
        (raw.de as Record<string, { image_alt?: unknown }> | undefined)?.[k]?.image_alt ?? '',
      ])
    ) as Record<string, string>
  );

  const set = (key: PageHeadersKey, patch: Partial<{ image_url: string; image_alt: string }>) =>
    setSlots((s) => ({ ...s, [key]: { ...s[key], ...patch } }));

  const enObj: Record<string, { image_alt: string }> = {};
  const deObj: Record<string, { image_alt: string }> = {};
  SLOTS.forEach(({ key }) => {
    if ((altEn[key] ?? '').trim()) enObj[key] = { image_alt: altEn[key].trim() };
    if ((altDe[key] ?? '').trim()) deObj[key] = { image_alt: altDe[key].trim() };
  });

  return (
    <form action={action} className="space-y-6 pb-24">
      {SLOTS.map(({ key }) => (
        <span key={key}>
          <input type="hidden" name={`headers_${key}_image_url`} value={slots[key]?.image_url ?? ''} />
          <input type="hidden" name={`headers_${key}_image_alt`} value={slots[key]?.image_alt ?? ''} />
        </span>
      ))}
      <input type="hidden" name="headers_en_json" value={JSON.stringify(enObj)} />
      <input type="hidden" name="headers_de_json" value={JSON.stringify(deObj)} />
      {state.message && (
        <p className={`border px-4 py-3 text-sm ${state.ok ? 'border-forest/40 bg-forest/5 text-forest' : 'border-red-300 bg-red-50 text-red-700'}`}>
          {state.message}
        </p>
      )}
      {SLOTS.map(({ key, label, hint }) => (
        <section key={key} className="border border-navy/12 bg-ivory p-6">
          <h2 className="font-display text-xl text-navy">{label}</h2>
          <p className="mt-1 text-[0.8rem] text-charcoal/60">{hint}</p>
          <div className="mt-4">
            <SingleImageField
              label={`Zdjęcie — ${label}`}
              url={slots[key]?.image_url ?? ''}
              alt={slots[key]?.image_alt ?? ''}
              onUrlChange={(image_url) => set(key, { image_url })}
              onAltChange={(image_alt) => set(key, { image_alt })}
              folder={`naglowki/${key}`}
            />
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="block text-[0.7rem] uppercase tracking-wide2 text-charcoal/60">Alt (EN)</span>
                <input
                  value={altEn[key] ?? ''}
                  onChange={(e) => setAltEn((s) => ({ ...s, [key]: e.target.value }))}
                  className="w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-brass"
                />
              </label>
              <label className="block space-y-1">
                <span className="block text-[0.7rem] uppercase tracking-wide2 text-charcoal/60">Alt (DE)</span>
                <input
                  value={altDe[key] ?? ''}
                  onChange={(e) => setAltDe((s) => ({ ...s, [key]: e.target.value }))}
                  className="w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-brass"
                />
              </label>
            </div>
          </div>
        </section>
      ))}
      <SubmitButton label="Zapisz nagłówki" />
    </form>
  );
}

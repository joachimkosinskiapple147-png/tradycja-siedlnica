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

export default function HeadersForm({ headers }: { headers: PageHeaders }) {
  const [state, action] = useFormState(savePageHeaders, { ok: false, message: '' });
  const [slots, setSlots] = useState<PageHeaders>(headers);

  const set = (key: PageHeadersKey, patch: Partial<{ image_url: string; image_alt: string }>) =>
    setSlots((s) => ({ ...s, [key]: { ...s[key], ...patch } }));

  return (
    <form action={action} className="space-y-6 pb-24">
      {SLOTS.map(({ key }) => (
        <span key={key}>
          <input type="hidden" name={`headers_${key}_image_url`} value={slots[key]?.image_url ?? ''} />
          <input type="hidden" name={`headers_${key}_image_alt`} value={slots[key]?.image_alt ?? ''} />
        </span>
      ))}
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
          </div>
        </section>
      ))}
      <SubmitButton label="Zapisz nagłówki" />
    </form>
  );
}

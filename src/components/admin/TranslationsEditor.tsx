'use client';

export type TrState = {
  en: Record<string, string | string[]>;
  de: Record<string, string | string[]>;
};

export function emptyTr(): TrState {
  return { en: {}, de: {} };
}

export function trFromRow(rowTranslations: unknown): TrState {
  const out = emptyTr();
  if (rowTranslations && typeof rowTranslations === 'object') {
    for (const lang of ['en', 'de'] as const) {
      const o = (rowTranslations as Record<string, unknown>)[lang];
      if (o && typeof o === 'object') {
        for (const [k, v] of Object.entries(o)) {
          if (typeof v === 'string') out[lang][k] = v;
          else if (Array.isArray(v)) out[lang][k] = v.filter((x) => typeof x === 'string') as string[];
        }
      }
    }
  }
  return out;
}

export type TrField = {
  key: string;
  label: string;
  multiline?: boolean;
  /** wiele wierszy (textarea: jedna pozycja na linię) */
  list?: boolean;
};

/**
 * Zwinięta sekcja tłumaczeń EN/DE. Rodzic trzyma stan i serializuje go
 * do ukrytego inputu `translations_json`.
 */
export default function TranslationsEditor({
  value,
  onChange,
  fields,
}: {
  value: TrState;
  onChange: (v: TrState) => void;
  fields: TrField[];
}) {
  const set = (lang: 'en' | 'de', key: string, v: string | string[]) =>
    onChange({ ...value, [lang]: { ...value[lang], [key]: v } });

  const renderField = (lang: 'en' | 'de', f: TrField) => {
    const v = value[lang]?.[f.key];
    if (f.list) {
      const text = Array.isArray(v) ? (v as string[]).join('\n') : typeof v === 'string' ? v : '';
      return (
        <textarea
          value={text}
          onChange={(e) => set(lang, f.key, e.target.value.split('\n'))}
          placeholder="Jedna pozycja na linię"
          rows={3}
          className="w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-brass"
        />
      );
    }
    if (f.multiline) {
      return (
        <textarea
          value={typeof v === 'string' ? v : ''}
          onChange={(e) => set(lang, f.key, e.target.value)}
          rows={3}
          className="w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-brass"
        />
      );
    }
    return (
      <input
        value={typeof v === 'string' ? v : ''}
        onChange={(e) => set(lang, f.key, e.target.value)}
        className="w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-brass"
      />
    );
  };

  return (
    <details className="border border-brass/40 bg-brass/5 px-4 py-3">
      <summary className="cursor-pointer text-[0.72rem] font-bold uppercase tracking-wide2 text-brass-deep">
        Tłumaczenia EN / DE (opcjonalnie — puste = polski tekst)
      </summary>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {(['en', 'de'] as const).map((lang) => (
          <div key={lang} className="space-y-3 border border-navy/10 bg-white/60 p-3">
            <div className="text-[0.72rem] font-bold uppercase tracking-wide2 text-navy">
              {lang === 'en' ? 'English' : 'Deutsch'}
            </div>
            {fields.map((f) => (
              <label key={f.key} className="block space-y-1">
                <span className="block text-[0.7rem] uppercase tracking-wide2 text-charcoal/60">{f.label}</span>
                {renderField(lang, f)}
              </label>
            ))}
          </div>
        ))}
      </div>
    </details>
  );
}

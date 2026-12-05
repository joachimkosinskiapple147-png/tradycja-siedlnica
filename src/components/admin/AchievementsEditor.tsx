'use client';

import { useState } from 'react';
import { parseAchievements, serializeAchievements, type AchievementEntry } from '@/lib/achievements';
import AchievementsTimeline from '@/components/site/AchievementsTimeline';

const inputCls =
  'w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-brass';

/**
 * Edytor osiągnięć: data + tytuł + miejsce, wiersz pod wierszem.
 * Zapisuje JEDNO pole tekstowe (JSON) — panel jasno pokazuje gdzie co wpisać,
 * a strona rysuje z tego elegancką oś czasu.
 */
export default function AchievementsEditor({ initial }: { initial?: string | null }) {
  const [rows, setRows] = useState<AchievementEntry[]>(() => {
    const parsed = parseAchievements(initial);
    return parsed.length ? parsed : [{ title: '' }];
  });

  const set = (i: number, patch: Partial<AchievementEntry>) =>
    setRows((prev) => prev.map((r, k) => (k === i ? { ...r, ...patch } : r)));

  const move = (i: number, dir: number) =>
    setRows((prev) => {
      const next = [...prev];
      const j = i + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const preview = serializeAchievements(rows);

  return (
    <div className="space-y-3">
      <input type="hidden" name="achievements" value={preview} />
      <p className="text-[0.8rem] leading-relaxed text-charcoal/60">
        Wpisz <strong>datę, tytuł i miejsce</strong> — każde osiągnięcie osobno, jedno pod drugim.
        Na stronie pojawi się jako elegancka <strong>oś czasu z linią</strong> (najnowsze daj na górę).
      </p>
      <div className="space-y-3">
        {rows.map((r, i) => (
          <div key={i} className="border border-navy/12 bg-cream p-3 sm:p-4">
            <div className="grid gap-2.5 sm:grid-cols-[170px_1fr]">
              <label className="block">
                <span className="mb-1 block text-[0.68rem] font-bold uppercase tracking-wide2 text-charcoal/60">
                  Data {i + 1}. osiągnięcia
                </span>
                <input
                  type="date"
                  value={r.date ?? ''}
                  onChange={(e) => set(i, { date: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[0.68rem] font-bold uppercase tracking-wide2 text-charcoal/60">
                  Tytuł (np. I miejsce — skoki 120 cm)
                </span>
                <input
                  value={r.title}
                  onChange={(e) => set(i, { title: e.target.value })}
                  placeholder="Co się wydarzyło?"
                  className={inputCls}
                />
              </label>
            </div>
            <label className="mt-2.5 block">
              <span className="mb-1 block text-[0.68rem] font-bold uppercase tracking-wide2 text-charcoal/60">
                Miejsce / szczegóły (opcjonalnie)
              </span>
              <input
                value={r.place ?? ''}
                onChange={(e) => set(i, { place: e.target.value })}
                placeholder="np. Zawody w Racocie, sędzia główny…"
                className={inputCls}
              />
            </label>
            <div className="mt-2.5 flex items-center gap-1.5">
              <button type="button" onClick={() => move(i, -1)} aria-label="Wyżej" className="rounded-sm border border-navy/15 px-2 py-1 text-xs hover:bg-ivory">↑</button>
              <button type="button" onClick={() => move(i, 1)} aria-label="Niżej" className="rounded-sm border border-navy/15 px-2 py-1 text-xs hover:bg-ivory">↓</button>
              <button type="button" onClick={() => setRows((prev) => prev.filter((_, k) => k !== i))} className="rounded-sm border border-red-300 px-2.5 py-1 text-xs text-red-600 hover:bg-red-50">Usuń wpis</button>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setRows((prev) => [...prev, { title: '' }])}
        className="btn-ghost"
      >
        + Dodaj osiągnięcie
      </button>
      {preview && (
        <div className="overflow-hidden rounded-2xl border border-navy/10 bg-ivory">
          <p className="px-4 pt-3 text-[0.68rem] font-bold uppercase tracking-wide2 text-charcoal/55">Podgląd osi czasu — tak zobaczy ją klient:</p>
          <div className="p-4"><AchievementsTimeline raw={preview} lang="pl" /></div>
        </div>
      )}
    </div>
  );
}

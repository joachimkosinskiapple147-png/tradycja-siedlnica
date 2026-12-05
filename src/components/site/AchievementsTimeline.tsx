import { formatAchievementDate, parseAchievements } from '@/lib/achievements';
import type { Lang } from '@/lib/lang';

/**
 * Oś czasu osiągnięć: datowane wpisy jeden pod drugim, połączone linią.
 * Duże, czytelne, premium — zamiast dawnego bloku tekstu.
 */
export default function AchievementsTimeline({ raw, lang }: { raw?: string | null; lang: Lang }) {
  const entries = parseAchievements(raw);
  if (!entries.length) return null;
  return (
    <ol className="relative mt-2 space-y-0">
      {entries.map((e, i) => {
        const date = formatAchievementDate(e.date, lang);
        const last = i === entries.length - 1;
        return (
          <li key={i} className="relative flex gap-4 pb-7 last:pb-1 sm:gap-5">
            {/* Oś: kropka + linia */}
            <span className="flex flex-col items-center" aria-hidden="true">
              <span className="mt-1.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-brass bg-ivory">
                <span className="h-1.5 w-1.5 rounded-full bg-brass-deep" />
              </span>
              {!last && <span className="mt-1 w-px flex-1 bg-gradient-to-b from-brass/70 via-brass/30 to-transparent" />}
            </span>
            {/* Treść wpisu */}
            <div className="min-w-0 flex-1 rounded-2xl border border-navy/10 bg-ivory px-4 py-3.5 sm:px-5 sm:py-4">
              {date && (
                <p className="text-[0.72rem] font-bold uppercase tracking-eyebrow text-brass-deep">{date}</p>
              )}
              <p className="mt-1 font-display text-[1.15rem] font-bold leading-snug text-navy sm:text-[1.3rem]">
                {e.title}
              </p>
              {e.place && (
                <p className="mt-1 text-[0.9rem] font-medium leading-relaxed text-charcoal/70">{e.place}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

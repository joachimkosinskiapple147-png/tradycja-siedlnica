import { createClient } from '@/lib/supabase/server';

type Row = { ok: boolean; warn?: boolean; label: string; detail: string };

/**
 * Autodiagnostyka panelu: widać OD RAZU czy dodawanie działa i gdzie jest
 * problem (konto, uprawnienia RLS, brakujące migracje, magazyn zdjęć).
 * Żaden check nie wywala strony — każdy błąd zamieniamy w czerwony wiersz.
 */
export default async function AdminHealth() {
  const rows: Row[] = [];
  try {
    const supabase = createClient();
    const { data: ud } = await supabase.auth.getUser();
    if (!ud.user) {
      rows.push({ ok: false, label: 'Logowanie', detail: 'Brak sesji — zaloguj się ponownie.' });
      return <HealthBox rows={rows} />;
    }
    rows.push({ ok: true, label: 'Logowanie', detail: ud.user.email ?? ud.user.id });

    try {
      const { data: admin, error } = await supabase
        .from('admins')
        .select('user_id')
        .eq('user_id', ud.user.id)
        .maybeSingle();
      if (error) throw error;
      if (admin) rows.push({ ok: true, label: 'Uprawnienia', detail: 'Konto jest administratorem.' });
      else
        rows.push({
          ok: false,
          label: 'Uprawnienia',
          detail: `To konto NIE jest w tabeli admins — żaden zapis się nie uda. W Supabase → SQL Editor uruchom: insert into public.admins (user_id) select id from auth.users where email = '${ud.user.email ?? ''}' on conflict do nothing;`,
        });
    } catch (e) {
      rows.push({ ok: false, label: 'Uprawnienia', detail: `Nie mogę sprawdzić tabeli admins (${msg(e)}). Uruchom supabase/schema.sql.` });
    }

    try {
      const { count, error } = await supabase.from('horses').select('id', { count: 'exact', head: true });
      if (error) throw error;
      rows.push({ ok: true, label: 'Baza koni', detail: `Odczyt działa (${count ?? 0} koni w bazie).` });
    } catch (e) {
      rows.push({ ok: false, label: 'Baza koni', detail: `Odczyt zablokowany (${msg(e)}). To dlatego dodawanie „robi awanturę".` });
    }

    try {
      const { error } = await supabase.from('horse_pedigree').select('image_url').limit(1);
      if (error) throw error;
      rows.push({ ok: true, label: 'Zdjęcie rodowodu', detail: 'Kolumny image_* istnieją — zdjęcie zapisze się.' });
    } catch (e) {
      rows.push({
        ok: true, warn: true,
        label: 'Zdjęcie rodowodu',
        detail: `Kolumn image_* nie ma w bazie (${msg(e)}). Nic nie ginie: zdjęcie rodowodu zapisuje się zapasowo i wyświetla normalnie (migracja w supabase/_RUN_THIS_IN_SQL_EDITOR.sql nadal zalecana, ale nieblokująca).`,
      });
    }

    try {
      const { error } = await supabase.storage.from('media').list('', { limit: 1 });
      if (error) throw error;
      rows.push({ ok: true, label: 'Magazyn zdjęć', detail: 'Bucket „media" odpowiada — wgrywanie powinno działać.' });
    } catch (e) {
      rows.push({ ok: false, label: 'Magazyn zdjęć', detail: `Bucket „media" nie odpowiada (${msg(e)}). Sprawdź Storage w Supabase.` });
    }
  } catch {
    rows.push({ ok: false, label: 'Panel', detail: 'Nie mogę połączyć się z Supabase. Sprawdź klucze w .env.local.' });
  }
  return <HealthBox rows={rows} />;
}

function msg(e: unknown): string {
  if (e instanceof Error) return e.message.slice(0, 160);
  if (typeof e === 'object' && e !== null) {
    const m = (e as { message?: unknown }).message;
    if (typeof m === 'string' && m) return m.slice(0, 160);
  }
  return String(e).slice(0, 160);
}

function HealthBox({ rows }: { rows: Row[] }) {
  const bad = rows.filter((r) => !r.ok).length;
  return (
    <div className={`card-app !rounded-2xl border-l-4 p-4 sm:p-5 ${bad ? '!border-l-red-500' : '!border-l-forest'}`}>
      <h2 className="font-display text-xl font-semibold text-navy">
        Stan panelu {bad ? `— ${bad} problem${bad === 1 ? '' : bad < 5 ? 'y' : 'ów'} do naprawy` : '— wszystko działa ✓'}
      </h2>
      <ul className="mt-3 space-y-2">
        {rows.map((r) => (
          <li
            key={r.label}
            className={`rounded-xl border px-3 py-2.5 text-[0.8rem] leading-relaxed ${
              !r.ok
                ? 'border-red-300 bg-red-50 text-red-800'
                : r.warn
                  ? 'border-amber-500/50 bg-amber-50 text-amber-900'
                  : 'border-forest/30 bg-forest/5 text-forest'
            }`}
          >
            <span className="font-bold">{!r.ok ? '✗' : r.warn ? '⚠' : '✓'} {r.label}: </span>
            <span className="font-medium break-words">{r.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import type { AboutPhoto, AboutValue, HomeContent, HomeSection, OpeningHoursRow, PageHeaders, PageHeadersKey, SiteSettings } from '@/lib/types';
import { dbErr, dbHint } from '@/lib/dbError';
import { isMissingColumnErr, parseLangJson } from '@/lib/action-helpers';

async function requireUser() {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect('/admin/login');
  return supabase;
}

/** Zbiera pola settings_<lang>_<pole> z formularza ustawień. */
function pickSettingsLang(fd: FormData, lang: string): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const k of ['footer_text', 'seo_title', 'seo_description', 'hours_note']) {
    const v = fd.get(`settings_${lang}_${k}`);
    if (typeof v === 'string' && v.trim()) out[k] = v.trim();
  }
  return out;
}

type ActionResult = { ok: boolean; message: string };

function str(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === 'string' ? v.trim() : '';
}

// ── Oś czasu (Nasza stajnia) ──────────────────────────────────────────────────
export async function saveTimeline(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane.' };
  const supabase = await requireUser();

  const years = fd.getAll('year').map(String);
  const titles = fd.getAll('title').map(String);
  const descriptions = fd.getAll('description').map(String);
  const imageUrls = fd.getAll('image_url').map(String);
  const imageAlts = fd.getAll('image_alt').map(String);
  const entryTrs = fd.getAll('entry_translations').map(String);

  function parseEntryTr(i: number): Record<string, unknown> | undefined {
    try {
      const v = JSON.parse(entryTrs[i] ?? '{}') as unknown;
      if (v && typeof v === 'object' && Object.keys(v).length) return v as Record<string, unknown>;
    } catch {
      /* brak */
    }
    return undefined;
  }

  try {
    await supabase.from('timeline_entries').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    const rows = years
      .map((year, i) => {
        const row: Record<string, unknown> = {
          year: year.trim(),
          title: titles[i]?.trim() ?? '',
          description: descriptions[i]?.trim() || null,
          image_url: imageUrls[i]?.trim() || null,
          image_alt: imageAlts[i]?.trim() || null,
          position: i,
        };
        const vtr = parseEntryTr(i);
        if (vtr) row.translations = vtr;
        return row;
      })
      .filter((r) => r.year && r.title);
    if (rows.length) {
      try {
        const { error } = await supabase.from('timeline_entries').insert(rows);
        if (error) throw error;
      } catch (e) {
        // Stara baza bez kolumny translations (przed migracją 0005).
        if (!isMissingColumnErr(e)) throw e;
        const stripped = rows.map((r) => {
          const { translations, ...rest } = r;
          void translations;
          return rest;
        });
        const { error } = await supabase.from('timeline_entries').insert(stripped);
        if (error) throw error;
      }
    }
  } catch (e) {
    console.error('[saveTimeline]', e);
    return { ok: false, message: `Nie udało się zapisać osi czasu (${dbErr(e)}).${dbHint(e) ? ' ' + dbHint(e) : ''}` };
  }

  revalidatePath('/admin/nasza-stajnia');
  revalidatePath('/nasza-stajnia');
  return { ok: true, message: 'Oś czasu została zapisana.' };
}

// ── Opis stajni ────────────────────────────────────────────────────────────────
export async function saveAboutContent(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane.' };
  const supabase = await requireUser();

  const valueTitles = fd.getAll('value_title').map(String);
  const valueDescs = fd.getAll('value_desc').map(String);
  const values: AboutValue[] = valueTitles
    .map((t, i) => ({ t: t.trim(), d: (valueDescs[i] ?? '').trim() }))
    .filter((v) => v.t && v.d);

  const photoUrls = fd.getAll('obiekty_url').map(String);
  const photoAlts = fd.getAll('obiekty_alt').map(String);
  const obiekty: AboutPhoto[] = photoUrls
    .map((url, i) => ({ url: url.trim(), alt: (photoAlts[i] ?? '').trim() }))
    .filter((p) => p.url);

  const value = {
    intro_text: str(fd, 'intro_text'),
    intro_image_url: str(fd, 'intro_image_url'),
    intro_image_alt: str(fd, 'intro_image_alt'),
    values,
    obiekty,
    en: parseLangJson(fd, 'about_en_json'),
    de: parseLangJson(fd, 'about_de_json'),
  };
  try {
    const { error } = await supabase
      .from('page_content')
      .upsert({ key: 'about', value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    if (error) throw error;
  } catch (e) {
    console.error('[saveAboutContent]', e);
    return { ok: false, message: `Nie udało się zapisać opisu stajni (${dbErr(e)}).${dbHint(e) ? ' ' + dbHint(e) : ''}` };
  }

  revalidatePath('/admin/nasza-stajnia');
  revalidatePath('/nasza-stajnia');
  return { ok: true, message: 'Opis stajni został zapisany.' };
}

// ── Nagłówki podstron ─────────────────────────────────────────────────────────
const HEADERS_KEYS: PageHeadersKey[] = ['konie', 'stanowka', 'na_sprzedaz', 'legendy', 'kontakt', 'nasza_stajnia', 'sukcesy'];

export async function savePageHeaders(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane.' };
  const supabase = await requireUser();

  const value = {} as PageHeaders & { en: unknown; de: unknown };
  HEADERS_KEYS.forEach((k) => {
    value[k] = {
      image_url: str(fd, `headers_${k}_image_url`),
      image_alt: str(fd, `headers_${k}_image_alt`),
    };
  });
  (value as Record<string, unknown>).en = parseLangJson(fd, 'headers_en_json');
  (value as Record<string, unknown>).de = parseLangJson(fd, 'headers_de_json');
  try {
    const { error } = await supabase
      .from('page_content')
      .upsert({ key: 'headers', value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    if (error) throw error;
  } catch (e) {
    console.error('[savePageHeaders]', e);
    return { ok: false, message: `Nie udało się zapisać nagłówków (${dbErr(e)}).${dbHint(e) ? ' ' + dbHint(e) : ''}` };
  }

  revalidatePath('/admin/naglowki');
  ['/konie', '/stanowka', '/na-sprzedaz', '/legendy', '/kontakt', '/nasza-stajnia', '/sukcesy'].forEach((p) => revalidatePath(p));
  return { ok: true, message: 'Nagłówki podstron zostały zapisane.' };
}

// ── Strona główna ──────────────────────────────────────────────────────────────
export async function saveHomeContent(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane.' };
  const supabase = await requireUser();

  const statNumbers = fd.getAll('stat_number').map(String);
  const statLabels = fd.getAll('stat_label').map(String);
  const stats = statNumbers
    .map((number, i) => ({ number: number.trim(), label: statLabels[i]?.trim() ?? '' }))
    .filter((s) => s.number && s.label);

  const sectionKeys = fd.getAll('section_key').map(String);
  const sectionVisible = fd.getAll('section_visible').map(String);
  const sections: HomeSection[] = sectionKeys.map((key, i) => ({
    key: key as HomeSection['key'],
    visible: sectionVisible[i] === 'true',
  }));

  // Zakładka Wydarzenia usunięta na zawsze — zachowujemy starą wartość z bazy
  // (pole nie jest już nigdzie wyświetlane ani edytowane).
  let existingFeaturedEventIds: string[] = [];
  try {
    const { data } = await supabase.from('page_content').select('value').eq('key', 'home').maybeSingle();
    const prev = (data?.value ?? {}) as Partial<HomeContent>;
    if (Array.isArray(prev.featured_event_ids)) existingFeaturedEventIds = prev.featured_event_ids.map(String).filter(Boolean);
  } catch {
    // brak odczytu = zostawiamy puste, zapis i tak przejdzie
  }

  const value: HomeContent & { en: Record<string, unknown>; de: Record<string, unknown> } = {
    hero_eyebrow: str(fd, 'hero_eyebrow'),
    hero_heading: str(fd, 'hero_heading'),
    hero_description: str(fd, 'hero_description'),
    hero_image_url: str(fd, 'hero_image_url'),
    hero_image_alt: str(fd, 'hero_image_alt'),
    hero_button1_label: str(fd, 'hero_button1_label'),
    hero_button1_href: str(fd, 'hero_button1_href'),
    hero_button2_label: str(fd, 'hero_button2_label'),
    hero_button2_href: str(fd, 'hero_button2_href'),
    intro_eyebrow: str(fd, 'intro_eyebrow'),
    intro_text: str(fd, 'intro_text'),
    stats,
    about_eyebrow: str(fd, 'about_eyebrow'),
    about_heading: str(fd, 'about_heading'),
    about_text: str(fd, 'about_text'),
    about_image_url: str(fd, 'about_image_url'),
    about_image_alt: str(fd, 'about_image_alt'),
    video_horse_slug: str(fd, 'video_horse_slug') || null,
    cta_heading: str(fd, 'cta_heading'),
    cta_bg_image_url: str(fd, 'cta_bg_image_url'),
    cta_bg_image_alt: str(fd, 'cta_bg_image_alt'),
    lake_image_url: str(fd, 'lake_image_url'),
    lake_image_alt: str(fd, 'lake_image_alt'),
    featured_horse_ids: fd.getAll('featured_horse_id').map(String).filter(Boolean),
    // Zakładka Wydarzenia usunięta na zawsze — zachowujemy starą wartość z bazy
    // (pole nie jest już nigdzie wyświetlane ani edytowane).
    featured_event_ids: existingFeaturedEventIds,
    featured_album_ids: fd.getAll('featured_album_id').map(String).filter(Boolean),
    sections,
    en: parseLangJson(fd, 'home_en_json'),
    de: parseLangJson(fd, 'home_de_json'),
  };

  try {
    const { error } = await supabase
      .from('page_content')
      .upsert({ key: 'home', value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    if (error) throw error;
  } catch (e) {
    console.error('[saveHomeContent]', e);
    return { ok: false, message: `Nie udało się zapisać treści strony głównej (${dbErr(e)}).${dbHint(e) ? ' ' + dbHint(e) : ''}` };
  }

  revalidatePath('/admin/strona-glowna');
  revalidatePath('/');
  return { ok: true, message: 'Treści strony głównej zostały zapisane.' };
}

// ── Ustawienia ogólne ────────────────────────────────────────────────────────
export async function saveSiteSettings(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured) return { ok: false, message: 'Skonfiguruj Supabase, aby zapisywać dane.' };
  const supabase = await requireUser();

  const days = fd.getAll('hours_day').map(String);
  const hoursVals = fd.getAll('hours_value').map(String);
  const hours: OpeningHoursRow[] = days
    .map((day, i) => ({ day: day.trim(), hours: hoursVals[i]?.trim() ?? '' }))
    .filter((h) => h.day && h.hours);

  const value: SiteSettings & { en: Record<string, unknown>; de: Record<string, unknown> } = {
    phone: str(fd, 'phone'),
    phone_href: str(fd, 'phone_href'),
    email: str(fd, 'email'),
    address_label: str(fd, 'address_label'),
    address_full: str(fd, 'address_full'),
    map_query: str(fd, 'map_query'),
    hours,
    hours_note: str(fd, 'hours_note'),
    social_facebook: str(fd, 'social_facebook'),
    social_instagram: str(fd, 'social_instagram'),
    social_youtube: str(fd, 'social_youtube'),
    seo_title: str(fd, 'seo_title'),
    seo_description: str(fd, 'seo_description'),
    footer_text: str(fd, 'footer_text'),
    show_gallery: fd.get('show_gallery') === 'on',
    // Zakładka Wydarzenia usunięta na zawsze — na stałe wyłączona.
    show_events: false,
    show_success: fd.get('show_success') === 'on',
    en: pickSettingsLang(fd, 'en'),
    de: pickSettingsLang(fd, 'de'),
  };

  try {
    const { error } = await supabase
      .from('site_settings')
      .upsert({ key: 'general', value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    if (error) throw error;
  } catch (e) {
    console.error('[saveSiteSettings]', e);
    return { ok: false, message: `Nie udało się zapisać ustawień (${dbErr(e)}).${dbHint(e) ? ' ' + dbHint(e) : ''}` };
  }

  revalidatePath('/admin/ustawienia');
  revalidatePath('/', 'layout');
  return { ok: true, message: 'Ustawienia zostały zapisane.' };
}

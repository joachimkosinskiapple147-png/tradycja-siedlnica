'use server';

import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { t } from '@/lib/dict';
import type { Lang } from '@/lib/lang';

function langOf(formData: FormData): Lang {
  const v = formData.get('lang');
  return v === 'en' || v === 'de' ? v : 'pl';
}

export type FormState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
};

const baseSchemaFor = (lang: Lang) => {
  const d = t(lang);
  return {
    name: z.string().trim().min(2, d.forms.errName).max(120),
    email: z.string().trim().email(d.forms.errEmail),
    phone: z.string().trim().max(40).optional().or(z.literal('')),
    message: z.string().trim().min(10, d.forms.errMessage).max(3000),
    consent: z.literal('on', { errorMap: () => ({ message: d.forms.errConsent }) }),
    // honeypot antyspamowy — musi być pusty
    company: z.string().max(0).optional().or(z.literal('')),
  };
};

const contactSchemaFor = (lang: Lang) =>
  z.object({
    ...baseSchemaFor(lang),
    subject: z.string().trim().max(160).optional().or(z.literal('')),
    country: z.string().trim().max(80).optional().or(z.literal('')),
  });

const inquirySchemaFor = (lang: Lang) =>
  z.object({
    ...baseSchemaFor(lang),
    country: z.string().trim().max(80).optional().or(z.literal('')),
    horse_slug: z.string().trim().max(200).optional().or(z.literal('')),
    horse_name: z.string().trim().max(200).optional().or(z.literal('')),
  });

async function persist(payload: Record<string, unknown>, lang: Lang): Promise<FormState> {
  if (isSupabaseConfigured) {
    try {
      const supabase = createClient();
      const { error } = await supabase.from('contact_messages').insert(payload);
      if (error) throw error;
    } catch (e) {
      console.error('[inquiries] błąd zapisu do bazy:', e);
      const d = t(lang);
      return {
        ok: false,
        message: d.forms.errPersist,
      };
    }
  } else {
    // Tryb bez bazy — logujemy zgłoszenie i zwracamy sukces (do celów demonstracyjnych).
    console.info('[inquiries] (tryb demonstracyjny, brak bazy) zgłoszenie:', payload);
  }

  // Powiadomienie e-mail: patrz README → „Konfiguracja e-mail”. Wysyłkę realizuje
  // funkcja brzegowa / webhook Supabase lub dostawca (Resend). Hak w jednym miejscu:
  await notifyAdminEmail().catch((e) => console.error('[email] pominięto:', e));

  const d = t(lang);
  return {
    ok: true,
    message: d.forms.okSent,
  };
}

async function notifyAdminEmail() {
  // Miejsce na integrację e-mail (np. Resend). Aktywne po ustawieniu RESEND_API_KEY.
  if (!process.env.RESEND_API_KEY) return;
  // Przykład (do włączenia po dodaniu zależności 'resend' i klucza):
  // const { Resend } = await import('resend');
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({ ... });
}

function zodErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const lang = langOf(formData);
  const d = t(lang);
  const parsed = contactSchemaFor(lang).safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, message: d.forms.errCheck, errors: zodErrors(parsed.error) };
  }
  const data = parsed.data;
  return persist(
    {
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      country: data.country || null,
      subject: data.subject || d.forms.defaultSubject,
      message: data.message,
      status: 'nowa',
    },
    lang
  );
}

export async function submitInquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const lang = langOf(formData);
  const d = t(lang);
  const parsed = inquirySchemaFor(lang).safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, message: d.forms.errCheck, errors: zodErrors(parsed.error) };
  }
  const data = parsed.data;
  return persist(
    {
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      country: data.country || null,
      message: data.message,
      horse_slug: data.horse_slug || null,
      horse_name: data.horse_name || null,
      subject: d.forms.inquirySubject(data.horse_name ?? ''),
      status: 'nowa',
    },
    lang
  );
}

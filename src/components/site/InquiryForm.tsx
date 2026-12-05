'use client';

import { useFormState } from 'react-dom';
import { submitInquiry, type FormState } from '@/actions/inquiries';
import { Field, TextArea, Consent, Honeypot, SubmitButton, FormResult } from './FormBits';
import type { Lang } from '@/lib/lang';
import { t } from '@/lib/dict';

const initial: FormState = { ok: false, message: '' };

export default function InquiryForm({ horseSlug, horseName, lang }: { horseSlug: string; horseName: string; lang: Lang }) {
  const d = t(lang);
  const [state, action] = useFormState(submitInquiry, initial);

  if (state.ok) {
    return <FormResult state={state} />;
  }

  return (
    <form action={action} className="relative space-y-4">
      <Honeypot />
      <input type="hidden" name="horse_slug" value={horseSlug} />
      <input type="hidden" name="horse_name" value={horseName} />
      <input type="hidden" name="lang" value={lang} />

      <p className="text-sm text-charcoal/70">
        {d.forms.aboutHorse} <span className="font-semibold text-navy">{horseName}</span>
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={d.forms.name} name="name" required autoComplete="name" error={state.errors?.name} />
        <Field label={d.forms.email} name="email" type="email" required autoComplete="email" error={state.errors?.email} />
        <Field label={d.forms.phone} name="phone" type="tel" autoComplete="tel" error={state.errors?.phone} />
        <Field label={d.forms.country} name="country" autoComplete="country-name" />
      </div>
      <TextArea
        label={d.forms.message}
        name="message"
        required
        error={state.errors?.message}
        defaultValue={d.forms.defaultMsg(horseName)}
      />
      <Consent error={state.errors?.consent} lang={lang} />
      <FormResult state={state.message ? state : null} />
      <SubmitButton label={d.forms.sendInquiry} lang={lang} />
    </form>
  );
}

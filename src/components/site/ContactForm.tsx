'use client';

import { useFormState } from 'react-dom';
import { submitContact, type FormState } from '@/actions/inquiries';
import { Field, TextArea, Consent, Honeypot, SubmitButton, FormResult } from './FormBits';
import type { Lang } from '@/lib/lang';
import { t } from '@/lib/dict';

const initial: FormState = { ok: false, message: '' };

export default function ContactForm({ defaultSubject, lang }: { defaultSubject?: string; lang: Lang }) {
  const [state, action] = useFormState(submitContact, initial);
  const d = t(lang);

  if (state.ok) return <FormResult state={state} />;

  return (
    <form action={action} className="relative space-y-4">
      <Honeypot />
      <input type="hidden" name="lang" value={lang} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={d.forms.name} name="name" required autoComplete="name" error={state.errors?.name} />
        <Field label={d.forms.email} name="email" type="email" required autoComplete="email" error={state.errors?.email} />
        <Field label={d.forms.phone} name="phone" type="tel" autoComplete="tel" error={state.errors?.phone} />
        <Field label={d.forms.subject} name="subject" error={state.errors?.subject} defaultValue={defaultSubject} />
      </div>
      <TextArea label={d.forms.message} name="message" required error={state.errors?.message} />
      <Consent error={state.errors?.consent} lang={lang} />
      <FormResult state={state.message ? state : null} />
      <SubmitButton lang={lang} />
    </form>
  );
}

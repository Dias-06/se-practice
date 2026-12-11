import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

type Fields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const { t } = useLanguage();
  const [values, setValues] = useState<Fields>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const validate = (v: Fields): Errors => {
    const errs: Errors = {};
    if (!v.name.trim()) errs.name = t('contact.error_required');
    else if (v.name.trim().length < 2) errs.name = t('contact.error_short_name');
    if (!v.email.trim()) errs.email = t('contact.error_required');
    else if (!EMAIL_RE.test(v.email.trim())) errs.email = t('contact.error_invalid_email');
    if (!v.subject.trim()) errs.subject = t('contact.error_required');
    if (!v.message.trim()) errs.message = t('contact.error_required');
    else if (v.message.trim().length < 10) errs.message = t('contact.error_short_message');
    return errs;
  };

  const onChange = (field: keyof Fields) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
    setSent(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setSent(false);
      const first = document.querySelector<HTMLElement>(`[data-error="true"]`);
      first?.focus();
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
      setValues({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border px-4 py-2.5 text-sm bg-white transition-colors outline-none focus:ring-2 focus:ring-teal-600/30 ${
      hasError
        ? 'border-red-400 focus:border-red-500'
        : 'border-stone-300 focus:border-teal-600'
    }`;

  const field = (
    name: keyof Fields,
    label: string,
    placeholder: string,
    type: 'text' | 'email' = 'text'
  ) => {
    const hasError = Boolean(errors[name]);
    return (
      <div>
        <label htmlFor={`contact-${name}`} className="block text-sm font-medium text-stone-700 mb-1.5">
          {label}
        </label>
        <input
          id={`contact-${name}`}
          name={name}
          type={type}
          value={values[name]}
          onChange={onChange(name)}
          placeholder={placeholder}
          data-error={hasError}
          aria-invalid={hasError}
          aria-describedby={hasError ? `contact-${name}-error` : undefined}
          className={inputClass(hasError)}
        />
        {hasError && (
          <p id={`contact-${name}-error`} role="alert" className="mt-1 text-xs text-red-600">
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title={t('contact.title')} subtitle={t('contact.subtitle')} />
        <form onSubmit={onSubmit} noValidate className="max-w-xl space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            {field('name', t('contact.name'), t('contact.name_placeholder'))}
            {field('email', t('contact.email'), t('contact.email_placeholder'), 'email')}
          </div>
          {field('subject', t('contact.subject'), t('contact.subject_placeholder'))}
          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-stone-700 mb-1.5">
              {t('contact.message')}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={onChange('message')}
              placeholder={t('contact.message_placeholder')}
              data-error={Boolean(errors.message)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={`${inputClass(Boolean(errors.message))} resize-y`}
            />
            {errors.message && (
              <p id="contact-message-error" role="alert" className="mt-1 text-xs text-red-600">
                {errors.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 transition-colors"
          >
            <Send className="w-4 h-4" />
            {sending ? t('contact.sending') : t('contact.send')}
          </button>
          {sent && (
            <p role="status" className="flex items-center gap-2 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {t('contact.success')}
            </p>
          )}
          <p className="text-xs text-stone-500">{t('contact.note')}</p>
        </form>
      </div>
    </section>
  );
}

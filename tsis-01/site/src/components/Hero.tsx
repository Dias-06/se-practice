import { ArrowRight, Mail, GraduationCap } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-teal-50 via-stone-50 to-white pt-32 pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-56 w-56 rounded-full bg-amber-100/50 blur-3xl"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-medium text-teal-800">
            <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
            {t('hero.available')}
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-stone-900 leading-tight">
            {t('hero.greeting')}{' '}
            <span className="text-teal-700">{t('hero.name')}</span>
          </h1>
          <p className="mt-3 flex items-center gap-2 text-lg font-medium text-stone-700">
            <GraduationCap className="w-5 h-5 text-teal-700" />
            {t('hero.role')}
          </p>
          <p className="mt-4 text-base leading-relaxed text-stone-600">{t('hero.intro')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
            >
              {t('hero.cta_projects')}
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 hover:border-teal-600 hover:text-teal-700 transition-colors"
            >
              <Mail className="w-4 h-4" />
              {t('hero.cta_contact')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

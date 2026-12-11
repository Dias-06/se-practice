import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

export default function Privacy() {
  const { t } = useLanguage();

  const notIncluded = [t('privacy.p3.1'), t('privacy.p3.2'), t('privacy.p3.3')];

  return (
    <section id="privacy" className="scroll-mt-20 py-20 bg-stone-50 border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title={t('privacy.title')} />
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4 text-stone-600 leading-relaxed">
            <p>{t('privacy.p1')}</p>
            <p>{t('privacy.p2')}</p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h3 className="flex items-center gap-2 font-semibold text-stone-900">
              <ShieldCheck className="w-5 h-5 text-teal-700" />
              {t('privacy.p3_intro')}
            </h3>
            <ul className="mt-4 space-y-2">
              {notIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-stone-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

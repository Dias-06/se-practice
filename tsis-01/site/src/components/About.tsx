import { GraduationCap, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

export default function About() {
  const { t } = useLanguage();

  const facts = [
    { label: t('about.uni_label'), value: t('about.uni_value'), icon: <GraduationCap className="w-5 h-5" /> },
    { label: t('about.degree_label'), value: t('about.degree_value'), icon: <ExternalLink className="w-5 h-5 opacity-0" /> },
    { label: t('about.focus_label'), value: t('about.focus_value') },
    { label: t('about.location_label'), value: t('about.location_value') },
  ];

  return (
    <section id="about" className="scroll-mt-20 py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title={t('about.title')} />
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-4 text-stone-600 leading-relaxed">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {facts.map((f) => (
              <div key={f.label} className="rounded-xl border border-stone-200 bg-stone-50 p-4">
                <dt className="text-xs uppercase tracking-wide text-stone-500 flex items-center gap-2">
                  {f.icon}
                  {f.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-stone-800">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

import { Code2, Wrench, Cpu } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

const GROUPS = [
  {
    key: 'languages',
    icon: Code2,
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    key: 'frameworks',
    icon: Cpu,
    items: ['React', 'Tailwind CSS', 'Node.js', 'Flask'],
  },
  {
    key: 'tools',
    icon: Wrench,
    items: ['Git & GitHub', 'PostgreSQL', 'Figma', 'VS Code'],
  },
] as const;

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="scroll-mt-20 py-20 bg-stone-50 border-y border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title={t('skills.title')} subtitle={t('skills.subtitle')} />
        <div className="grid md:grid-cols-3 gap-6">
          {GROUPS.map(({ key, icon: Icon, items }) => (
            <div
              key={key}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 grid place-items-center">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="font-semibold text-stone-900">{t(`skills.${key}`)}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-sm text-stone-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Github, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

const GITHUB_URL = 'https://github.com/Dias-06';

const PROJECTS = [
  {
    key: 'newsapp',
    repo: 'news-app',
    tags: ['React', 'JavaScript', 'REST API'],
  },
  {
    key: 'tracker',
    repo: 'task-incident-tracker',
    tags: ['Python', 'CLI', 'Data'],
  },
] as const;

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="scroll-mt-20 py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title={t('projects.title')} subtitle={t('projects.subtitle')} />
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map(({ key, repo, tags }) => (
            <article
              key={repo}
              className="group rounded-2xl border border-stone-200 bg-stone-50 p-6 flex flex-col hover:border-teal-600/40 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold text-stone-900 flex items-center gap-2">
                  <Github className="w-5 h-5 text-stone-500" />
                  {t(`projects.${key}.name`)}
                </h3>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                  {key === 'newsapp' ? 'React' : 'Python'}
                </span>
              </div>
              <p className="mt-3 text-stone-600 leading-relaxed flex-1">{t(`projects.${key}.desc`)}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-white border border-stone-200 px-3 py-1 text-xs text-stone-600"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href={`${GITHUB_URL}/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors"
              >
                {t('projects.view')}
                <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 hover:border-teal-600 hover:text-teal-700 transition-colors"
          >
            <Github className="w-4 h-4" />
            {t('projects.more')}
          </a>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage, type Lang } from '@/i18n/LanguageContext';

const LANGS: { code: Lang; label: string }[] = [
  { code: 'kk', label: 'KK' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

const SECTIONS = ['about', 'skills', 'projects', 'hobbies', 'contact', 'privacy'] as const;

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('about');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const link = (id: string, label: string) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? 'true' : undefined}
      className={`text-sm font-medium transition-colors rounded-md px-3 py-2 ${
        active === id
          ? 'text-teal-700'
          : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
      }`}
    >
      {label}
    </a>
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-stone-200'
          : 'bg-white/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16" aria-label="Main">
        <a href="#top" className="flex items-center gap-2 font-semibold text-stone-900">
          <span className="w-9 h-9 rounded-full bg-teal-700 text-white grid place-items-center text-base font-bold">
            D
          </span>
          <span className="hidden sm:inline">Dias</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {SECTIONS.map((id) => link(id, t(`nav.${id}`)))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-stone-300 bg-white/70 p-1">
            <Globe className="w-4 h-4 text-stone-500 ml-1" aria-hidden="true" />
            {LANGS.map(({ code, label }) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                aria-label={`${t('a11y.choose_language')}: ${label}`}
                aria-pressed={lang === code}
                className={`px-2 py-0.5 text-xs font-semibold rounded-full transition-colors ${
                  lang === code ? 'bg-teal-700 text-white' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            className="md:hidden p-2 rounded-md text-stone-700 hover:bg-stone-100"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={t('a11y.toggle_menu')}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 pb-4 pt-2 flex flex-col">
          {SECTIONS.map((id) => link(id, t(`nav.${id}`)))}
        </div>
      )}
    </header>
  );
}

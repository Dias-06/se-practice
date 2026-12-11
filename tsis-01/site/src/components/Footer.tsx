import { useLanguage } from '@/i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-stone-900 text-stone-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm">© {new Date().getFullYear()} Dias · {t('privacy.footer')}</p>
        <a href="#privacy" className="text-sm hover:text-teal-300 transition-colors">
          {t('nav.privacy')}
        </a>
      </div>
    </footer>
  );
}

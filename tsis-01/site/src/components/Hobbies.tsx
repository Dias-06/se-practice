import { Music4, Gamepad2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SectionHeading from './SectionHeading';

const HOBBIES = [
  {
    key: 'dombra',
    icon: Music4,
    img: 'https://images.pexels.com/photos/29430293/pexels-photo-29430293.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Traditional Kazakh dombra with intricate woodwork',
  },
  {
    key: 'gaming',
    icon: Gamepad2,
    img: 'https://images.pexels.com/photos/7047607/pexels-photo-7047607.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Young man playing mobile games on a sofa',
  },
] as const;

export default function Hobbies() {
  const { t } = useLanguage();

  return (
    <section id="hobbies" className="scroll-mt-20 py-20 bg-stone-50 border-y border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading title={t('hobbies.title')} subtitle={t('hobbies.subtitle')} />
        <div className="grid md:grid-cols-2 gap-6">
          {HOBBIES.map(({ key, icon: Icon, img, alt }) => (
            <article
              key={key}
              className="group rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={img}
                  alt={alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-stone-900 flex items-center gap-2">
                  <Icon className="w-5 h-5 text-teal-700" />
                  {t(`hobbies.${key}.title`)}
                </h3>
                <p className="mt-2 text-stone-600 leading-relaxed">{t(`hobbies.${key}.desc`)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

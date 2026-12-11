import { useLanguage } from '@/i18n/LanguageContext';

type Props = {
  title: string;
  subtitle?: string;
  light?: boolean;
};

export default function SectionHeading({ title, subtitle, light }: Props) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2
        className={`text-3xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-stone-900'
        }`}
      >
        {title}
      </h2>
      <div className={`mt-2 h-1 w-12 rounded-full ${light ? 'bg-teal-300' : 'bg-teal-600'}`} />
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-stone-300' : 'text-stone-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

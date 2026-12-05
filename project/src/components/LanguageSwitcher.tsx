import { Globe, Check } from 'lucide-react';
import { languageLabels, languageOrder, type Language } from '@/data/portfolio';

type Props = {
  language: Language;
  onChange: (lang: Language) => void;
};

export default function LanguageSwitcher({ language, onChange }: Props) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/80 p-1 shadow-sm backdrop-blur">
      <Globe className="ml-2 h-4 w-4 text-slate-400" aria-hidden="true" />
      {languageOrder.map((lang) => {
        const active = lang === language;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => onChange(lang)}
            aria-pressed={active}
            aria-label={languageLabels[lang]}
            className={`relative flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide transition-all duration-200 sm:px-3 sm:text-sm ${
              active
                ? 'bg-teal-600 text-white shadow'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {lang}
            {active && <Check className="h-3 w-3" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Language } from '../../translations';

interface LanguageToggleProps {
  className?: string;
  compact?: boolean;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  className = '',
  compact = false,
}) => {
  const { language, setLanguage } = useLanguage();

  const languages: { code: Language; label: string; shortLabel: string; flag: string }[] = [
    {
      code: 'fr',
      label: 'Français',
      shortLabel: 'FR',
      flag: '🇫🇷',
    },
    {
      code: 'en',
      label: 'English',
      shortLabel: 'EN',
      flag: '🇬🇧',
    },
  ];

  return (
    <div
      role="group"
      aria-label="Sélecteur de langue / Language selector"
      className={`inline-flex items-center p-1 rounded-full bg-white/[0.05] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] backdrop-blur-md transition-colors ${className}`}
    >
      <div className="pl-1.5 pr-0.5 text-neutral-400 dark:text-neutral-500 flex items-center justify-center">
        <Globe className="w-3.5 h-3.5" />
      </div>

      {languages.map((lang) => {
        const isSelected = language === lang.code;

        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLanguage(lang.code)}
            aria-pressed={isSelected}
            aria-label={`Passer en ${lang.label} / Switch to ${lang.label}`}
            title={lang.label}
            className={`relative flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-[#0066ff] ${
              isSelected
                ? 'bg-[#0066ff] text-white font-bold shadow-sm shadow-[#0066ff]/25'
                : 'text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            <span className="text-[11px] font-semibold tracking-wider">
              {compact ? lang.shortLabel : `${lang.shortLabel}`}
            </span>
          </button>
        );
      })}
    </div>
  );
};

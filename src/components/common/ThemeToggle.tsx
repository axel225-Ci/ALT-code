import React from 'react';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useTheme, ThemeMode } from '../../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  compact?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '', compact = false }) => {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const options: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
    {
      id: 'system',
      label: 'Système',
      icon: <Laptop className="w-3.5 h-3.5" />,
    },
    {
      id: 'light',
      label: 'Clair',
      icon: <Sun className="w-3.5 h-3.5" />,
    },
    {
      id: 'dark',
      label: 'Sombre',
      icon: <Moon className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <div
      role="group"
      aria-label="Contrôle du thème visuel"
      className={`inline-flex items-center p-1 rounded-full bg-white/[0.05] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] backdrop-blur-md transition-colors ${className}`}
    >
      {options.map((opt) => {
        const isSelected = theme === opt.id;

        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setTheme(opt.id)}
            aria-pressed={isSelected}
            aria-label={`Activer le mode ${opt.label}${opt.id === 'system' ? ` (actuellement ${resolvedTheme})` : ''}`}
            title={`Mode ${opt.label}`}
            className={`relative flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-[#0066ff] ${
              isSelected
                ? 'bg-black text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                : 'text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            {opt.icon}
            {!compact && <span className="text-[11px] capitalize">{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
};

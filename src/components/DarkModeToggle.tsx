import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface DarkModeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
}

export const DarkModeToggle: React.FC<DarkModeToggleProps> = ({ isDark, onToggle, className = '' }) => {
  return (
    <button
      id="theme-toggle-button"
      onClick={onToggle}
      type="button"
      aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
      title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      className={`relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--rk-border)] bg-[var(--rk-bg-card)]/70 text-[var(--rk-cyan)] backdrop-blur-xl transition-all duration-300 hover:border-[var(--rk-border-strong)] hover:bg-[var(--rk-blue)]/10 cursor-pointer ${className}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 rotate-0 transition-transform duration-500 hover:rotate-90" />
      ) : (
        <Moon className="h-4 w-4 -rotate-12 transition-transform duration-500 hover:rotate-0" />
      )}
    </button>
  );
};

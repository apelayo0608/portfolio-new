import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { activeTheme, applyTheme, suppressThemeTransition, writeStoredTheme, type ThemeName } from '../lib/theme';

export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setDark(activeTheme() === 'dark');
    update();
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      suppressThemeTransition();
      update();
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const next: ThemeName = activeTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    writeStoredTheme(next);
    setDark(next === 'dark');
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      role="switch"
      aria-label="Dark mode"
      aria-checked={dark === null ? undefined : dark}
      onClick={toggle}
    >
      <Sun className="theme-icon theme-icon--sun" aria-hidden="true" size={20} strokeWidth={1.75} />
      <Moon className="theme-icon theme-icon--moon" aria-hidden="true" size={20} strokeWidth={1.75} />
    </button>
  );
}

export type ThemeName = 'light' | 'dark';

const THEME_KEY = 'theme';

export function readStoredTheme(): ThemeName | null {
  try {
    const value = window.localStorage.getItem(THEME_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(theme: ThemeName) {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked; the choice still applies for this visit.
  }
}

export function systemTheme(): ThemeName {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function activeTheme(): ThemeName {
  const applied = document.documentElement.getAttribute('data-theme');
  if (applied === 'light' || applied === 'dark') return applied;
  return readStoredTheme() ?? systemTheme();
}

export function syncThemeColor(theme: ThemeName | null) {
  const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"][data-theme-color]');
  metas.forEach((meta) => {
    const scheme = meta.dataset.themeColor;
    if (!scheme) return;
    meta.setAttribute('media', theme ? (scheme === theme ? 'all' : 'not all') : `(prefers-color-scheme: ${scheme})`);
  });
}

export function suppressThemeTransition() {
  const root = document.documentElement;
  root.classList.add('theme-changing');
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => root.classList.remove('theme-changing'));
  });
}

export function applyTheme(theme: ThemeName) {
  suppressThemeTransition();
  document.documentElement.setAttribute('data-theme', theme);
  syncThemeColor(theme);
}

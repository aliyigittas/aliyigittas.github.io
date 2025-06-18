import { createContext, useContext, useEffect, useState, useLayoutEffect } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: 'light' | 'dark'; // system modunda bile gerçek aktif tema
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>('system');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  // Sync the <html> tag class *before paint* to avoid a visible flash/flicker
  // when the user switches the theme. useLayoutEffect runs in the same phase
  // the DOM mutations are flushed, right after React commits the updates but
  // before the browser has painted, ensuring the correct class is already
  // present when the frame is rendered.
  useLayoutEffect(() => {
    const matchMedia = window.matchMedia('(prefers-color-scheme: dark)');

    const applyResolvedTheme = () => {
      const active = theme === 'system'
        ? (matchMedia.matches ? 'dark' : 'light')
        : theme;

      setResolvedTheme(active);
      document.documentElement.classList.toggle('dark', active === 'dark');
    };

    applyResolvedTheme();

    if (theme === 'system') {
      matchMedia.addEventListener('change', applyResolvedTheme);
      return () => matchMedia.removeEventListener('change', applyResolvedTheme);
    }
  }, [theme]);

  // İlk açılışta localStorage kontrolü
  useEffect(() => {
    const saved = localStorage.getItem('theme') as Theme | null;
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      setThemeState(saved);
    }
  }, []);

  // Apply the class synchronously so the UI updates in the same frame the
  // user clicks. This avoids a brief flash while React schedules/renders and
  // the layout-effect runs.
  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);

    // Persist choice
    localStorage.setItem('theme', newTheme);

    // Immediately reflect choice on <html> before the next paint.
    const matchMedia = window.matchMedia('(prefers-color-scheme: dark)');
    const shouldUseDark = newTheme === 'system' ? matchMedia.matches : newTheme === 'dark';
    document.documentElement.classList.toggle('dark', shouldUseDark);
  };

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
};
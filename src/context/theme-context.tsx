import { createContext, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ThemeContextType = {
  theme: ThemeMode;
  changeTheme: (theme: ThemeMode | ((pre: ThemeMode) => ThemeMode)) => void;
};

const applyStoredTheme = () => {
  const localTheme = localStorage.getItem('theme');
  if (localTheme === 'light' || localTheme === 'dark') return localTheme;
  return 'system';
};

export const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<ThemeMode>(applyStoredTheme);

  const changeTheme: ThemeContextType['changeTheme'] = (value) => {
    setTheme(value);
  };

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const resolvedTheme = theme === 'system' ? (mediaQuery.matches ? 'dark' : 'light') : theme;
      root.dataset['theme'] = resolvedTheme;
      localStorage.setItem('theme', resolvedTheme);
    };

    applyTheme();

    if (theme === 'system') {
      mediaQuery.addEventListener('change', applyTheme);
      return () => mediaQuery.removeEventListener('change', applyTheme);
    }
  }, [theme]);

  return <ThemeContext value={{ theme, changeTheme }}>{children}</ThemeContext>;
};

import { createContext, useEffect, useRef, useState } from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ThemeContextType = {
  theme: ThemeMode;
  changeTheme: (theme: ThemeMode | ((pre: ThemeMode) => ThemeMode)) => void;
};

const applyStoredTheme = (): ThemeMode => {
  const localTheme = localStorage.getItem('theme') || 'system';
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  if (localTheme !== 'system') return localTheme as ThemeMode;

  return mediaQuery.matches ? 'dark' : 'light';
};

export const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<ThemeMode>(applyStoredTheme);
  const initialRef = useRef(false);

  const changeTheme: ThemeContextType['changeTheme'] = (value) => {
    setTheme(value);
  };

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const resolvedTheme = theme === 'system' ? (mediaQuery.matches ? 'dark' : 'light') : theme;

      if (!initialRef.current) {
        setTheme(resolvedTheme);
        initialRef.current = true;
      }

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

import { ThemeContext } from '@/context/theme-context';
import { useContext } from 'react';

function useThemeContext() {
  const context = useContext(ThemeContext);

  if (!context) throw new Error('ThemeContext cannot be used outside the ThemeProvider');

  return context;
}

export default useThemeContext;

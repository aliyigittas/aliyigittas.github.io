import { createContext, useContext, useEffect, useState, useLayoutEffect } from 'react';
import colorConfig from '../config/colors.json';
import { useTheme } from './theme-context';

type ColorTheme = keyof typeof colorConfig.themes;

interface ColorContextType {
  colorTheme: ColorTheme;
  setColorTheme: (theme: ColorTheme) => void;
  getColor: (type: 'primary' | 'primaryHover' | 'primaryFocus') => string;
  availableThemes: Array<{
    id: ColorTheme;
    name: string;
    nameEn: string;
    primary: { light: string; dark: string };
  }>;
}

const ColorContext = createContext<ColorContextType | undefined>(undefined);

export const ColorProvider = ({ children }: { children: React.ReactNode }) => {
  const [colorTheme, setColorThemeState] = useState<ColorTheme>(colorConfig.defaultTheme as ColorTheme);
  const { resolvedTheme } = useTheme();

  // İlk açılışta localStorage kontrolü
  useEffect(() => {
    const saved = localStorage.getItem('colorTheme') as ColorTheme | null;
    if (saved && colorConfig.themes[saved]) {
      setColorThemeState(saved);
    }
  }, []);

  // CSS custom properties'i güncelle
  useLayoutEffect(() => {
    const theme = colorConfig.themes[colorTheme];
    const root = document.documentElement;
    
    // CSS custom properties'i ayarla
    root.style.setProperty('--color-primary', theme.primary[resolvedTheme]);
    root.style.setProperty('--color-primary-hover', theme.primaryHover[resolvedTheme]);
    root.style.setProperty('--color-primary-focus', theme.primaryFocus[resolvedTheme]);
  }, [colorTheme, resolvedTheme]);

  const setColorTheme = (newTheme: ColorTheme) => {
    setColorThemeState(newTheme);
    localStorage.setItem('colorTheme', newTheme);
  };

  const getColor = (type: 'primary' | 'primaryHover' | 'primaryFocus'): string => {
    const theme = colorConfig.themes[colorTheme];
    return theme[type][resolvedTheme];
  };

  const availableThemes = Object.entries(colorConfig.themes).map(([id, theme]) => ({
    id: id as ColorTheme,
    name: theme.name,
    nameEn: theme.nameEn,
    primary: theme.primary
  }));

  return (
    <ColorContext.Provider value={{ 
      colorTheme, 
      setColorTheme, 
      getColor, 
      availableThemes 
    }}>
      {children}
    </ColorContext.Provider>
  );
};

export const useColor = () => {
  const context = useContext(ColorContext);
  if (!context) throw new Error('useColor must be used inside ColorProvider');
  return context;
};

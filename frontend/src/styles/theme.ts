/**
 * Theme Engine Architecture
 * Centralized theme system for the Control Activity application
 * Designed to support multiple themes (light, dark, AMOLED, accessibility, custom)
 */

export type ThemeName = 'light' | 'dark';

export interface ThemeDefinition {
  name: ThemeName;
  colors: {
    primary: string;
    'primary-foreground': string;
    secondary: string;
    'secondary-foreground': string;
    accent: string;
    'accent-foreground': string;
    muted: string;
    'muted-foreground': string;
    destructive: string;
    'destructive-foreground': string;
    success: string;
    'success-foreground': string;
    warning: string;
    'warning-foreground': string;
    info: string;
    'info-foreground': string;
    background: string;
    foreground: string;
    card: string;
    'card-foreground': string;
    border: string;
    input: string;
    ring: string;
  };
  semantic: {
    'surface-primary': string;
    'surface-secondary': string;
    'text-primary': string;
    'text-secondary': string;
    'text-tertiary': string;
    'action-primary': string;
    'action-secondary': string;
  };
}

export const themeDefinitions: Record<ThemeName, ThemeDefinition> = {
  light: {
    name: 'light',
    colors: {
      primary: '222.2 47.4% 11.2%',
      'primary-foreground': '210 40% 98%',
      secondary: '210 40% 96.1%',
      'secondary-foreground': '222.2 47.4% 11.2%',
      accent: '210 40% 96.1%',
      'accent-foreground': '222.2 47.4% 11.2%',
      muted: '210 40% 96.1%',
      'muted-foreground': '215.4 16.3% 46.9%',
      destructive: '0 84.2% 60.2%',
      'destructive-foreground': '210 40% 98%',
      success: '142.1 76.2% 36.3%',
      'success-foreground': '355.7 100% 97.3%',
      warning: '32.6 94.6% 43.9%',
      'warning-foreground': '210 40% 98%',
      info: '199.1 89.7% 48%',
      'info-foreground': '210 40% 98%',
      background: '0 0% 100%',
      foreground: '222.2 84% 4.9%',
      card: '0 0% 100%',
      'card-foreground': '222.2 84% 4.9%',
      border: '214.3 31.8% 91.4%',
      input: '214.3 31.8% 91.4%',
      ring: '222.2 84% 4.9%',
    },
    semantic: {
      'surface-primary': '0 0% 100%',
      'surface-secondary': '210 40% 96.1%',
      'text-primary': '222.2 84% 4.9%',
      'text-secondary': '215.4 16.3% 46.9%',
      'text-tertiary': '214.3 31.8% 91.4%',
      'action-primary': '222.2 47.4% 11.2%',
      'action-secondary': '210 40% 96.1%',
    },
  },
  dark: {
    name: 'dark',
    colors: {
      primary: '210 40% 98%',
      'primary-foreground': '222.2 47.4% 11.2%',
      secondary: '217.2 32.6% 17.5%',
      'secondary-foreground': '210 40% 98%',
      accent: '217.2 32.6% 17.5%',
      'accent-foreground': '210 40% 98%',
      muted: '217.2 32.6% 17.5%',
      'muted-foreground': '215 20.2% 65.1%',
      destructive: '0 62.8% 30.6%',
      'destructive-foreground': '210 40% 98%',
      success: '142.1 70.6% 45.3%',
      'success-foreground': '144.9 80.4% 10%',
      warning: '32.6 94.6% 43.9%',
      'warning-foreground': '210 40% 98%',
      info: '199.1 89.7% 48%',
      'info-foreground': '210 40% 98%',
      background: '222.2 84% 4.9%',
      foreground: '210 40% 98%',
      card: '222.2 84% 4.9%',
      'card-foreground': '210 40% 98%',
      border: '217.2 32.6% 17.5%',
      input: '217.2 32.6% 17.5%',
      ring: '212.7 26.8% 83.9%',
    },
    semantic: {
      'surface-primary': '222.2 84% 4.9%',
      'surface-secondary': '217.2 32.6% 17.5%',
      'text-primary': '210 40% 98%',
      'text-secondary': '215 20.2% 65.1%',
      'text-tertiary': '217.2 32.6% 17.5%',
      'action-primary': '210 40% 98%',
      'action-secondary': '217.2 32.6% 17.5%',
    },
  },
};

export const themeMapping = {
  light: themeDefinitions.light,
  dark: themeDefinitions.dark,
} as const;

export const defaultTheme: ThemeName = 'light';

export function getTheme(themeName: ThemeName): ThemeDefinition {
  return themeDefinitions[themeName];
}

export function getAllThemes(): ThemeName[] {
  return Object.keys(themeDefinitions) as ThemeName[];
}

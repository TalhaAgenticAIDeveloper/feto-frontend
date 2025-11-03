export type ColorScheme = 'light' | 'dark';

export interface ThemeColors {
  background: string;
  primary: string;
  primaryHover: string;
  panel: string;
  border: string;
  card: string;
  input: string;
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
  status: {
    success: string;
    successBg: string;
    error: string;
    errorBg: string;
    warning: string;
    warningBg: string;
  };
}

export interface ThemeShadows {
  small: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
    elevation: number;
  };
  medium: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
    elevation: number;
  };
}

export interface ThemeType {
  colors: ThemeColors;
  shadows: ThemeShadows;
}

// Light Theme
export const lightTheme: ThemeType = {
  colors: {
    background: '#ffffff',
    primary: '#003260',
    primaryHover: '#001a33',
    panel: '#f9fafb', // gray-50
    card: '#ffffff',
    input: '#ffffff',
    border: '#d1d5db', // gray-300
    text: {
      primary: '#ffffff',
      secondary: '#374151', // gray-700
      tertiary: '#6b7280', // gray-500
    },
    status: {
      success: '#22c55e', // green-500
      successBg: 'rgba(34, 197, 94, 0.1)',
      error: '#ef4444', // red-500
      errorBg: 'rgba(239, 68, 68, 0.1)',
      warning: '#f59e0b', // amber-500
      warningBg: 'rgba(245, 158, 11, 0.1)',
    },
  },
  shadows: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 4,
    },
  },
};

// Dark Theme
export const darkTheme: ThemeType = {
  colors: {
    background: '#0f172a', // slate-900
    primary: '#0ea5e9', // sky-500
    primaryHover: '#0284c7', // sky-600
    panel: '#1e293b', // slate-800
    card: '#1e293b', // slate-800
    input: '#334155', // slate-700
    border: '#475569', // slate-600
    text: {
      primary: '#ffffff',
      secondary: '#e2e8f0', // slate-200
      tertiary: '#94a3b8', // slate-400
    },
    status: {
      success: '#22c55e', // green-500
      successBg: 'rgba(34, 197, 94, 0.15)',
      error: '#ef4444', // red-500
      errorBg: 'rgba(239, 68, 68, 0.15)',
      warning: '#f59e0b', // amber-500
      warningBg: 'rgba(245, 158, 11, 0.15)',
    },
  },
  shadows: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.3,
      shadowRadius: 2,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.4,
      shadowRadius: 4,
      elevation: 4,
    },
  },
};

// Default export for backward compatibility
export const Theme = lightTheme;

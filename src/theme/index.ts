export const colors = {
  // Brand & Kids theme
  primary: '#4F46E5',       // Indigo / Royal Blue
  primaryLight: '#818CF8',
  primaryDark: '#3730A3',

  secondary: '#EC4899',     // Friendly Bubblegum Pink
  secondaryLight: '#F472B6',

  accentYellow: '#FBBF24',  // Warm Gold / Star color
  accentYellowDark: '#D97706',
  accentGreen: '#10B981',   // Success Green
  accentGreenLight: '#34D399',
  accentOrange: '#F97316',  // Energetic Orange
  accentPurple: '#8B5CF6',  // Magic Purple
  accentCyan: '#06B6D4',    // Sky Cyan

  // Backgrounds
  background: '#F0F7FF',   // Soft sky background
  surface: '#FFFFFF',
  surfaceCard: '#FFFFFF',
  surfaceDim: '#E2E8F0',

  // Text
  textPrimary: '#1E293B',
  textSecondary: '#64748B',
  textLight: '#94A3B8',
  textWhite: '#FFFFFF',

  // Status
  locked: '#CBD5E1',
  lockedDark: '#94A3B8',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',

  // Shadow & Borders
  border: '#E2E8F0',
  borderHighlight: '#CBD5E1',
  shadow: '#0F172A',
};

export const typography = {
  arabicFont: 'System',
  fontFamily: 'System',
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
    arabicLarge: 72,
    arabicHero: 110,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    heavy: '800' as const,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  full: 9999,
};

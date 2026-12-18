export const darkColors = {
  background: {
    primary: '#050507',
    secondary: '#0B0C10',
    tertiary: '#101218',
    elevated: '#14161F',
    glass: 'rgba(20, 22, 31, 0.72)',
    overlay: 'rgba(5, 5, 7, 0.78)',
  },
  text: {
    primary: '#F5F6FA',
    secondary: '#A1A6B8',
    muted: '#6B7280',
    inverse: '#050507',
  },
  accent: {
    violet: '#7C3AED',
    violetHover: '#8B5CF6',
    violetActive: '#6D28D9',
    purple: '#A855F7',
    blue: '#3B82F6',
    blueHover: '#60A5FA',
    blueActive: '#2563EB',
  },
  border: {
    subtle: 'rgba(255, 255, 255, 0.08)',
    default: 'rgba(255, 255, 255, 0.14)',
    active: 'rgba(124, 58, 237, 0.55)',
    focus: '#8B5CF6',
  },
  semantic: {
    success: '#10B981',
    successMuted: 'rgba(16, 185, 129, 0.15)',
    warning: '#F59E0B',
    warningMuted: 'rgba(245, 158, 11, 0.15)',
    error: '#EF4444',
    errorMuted: 'rgba(239, 68, 68, 0.15)',
    info: '#3B82F6',
    infoMuted: 'rgba(59, 130, 246, 0.15)',
  },
  interactive: {
    hover: 'rgba(255, 255, 255, 0.06)',
    active: 'rgba(255, 255, 255, 0.10)',
    disabledBg: 'rgba(255, 255, 255, 0.04)',
    disabledText: 'rgba(255, 255, 255, 0.30)',
  },
  gradients: {
    brand: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
    subtleSurface: 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 100%)',
  },
} as const;

export const lightColors = {
  background: {
    primary: '#FAFAFC',
    secondary: '#F1F2F6',
    tertiary: '#E8EAF0',
    elevated: '#FFFFFF',
    glass: 'rgba(255, 255, 255, 0.78)',
    overlay: 'rgba(15, 17, 26, 0.45)',
  },
  text: {
    primary: '#0B0C10',
    secondary: '#4B5563',
    muted: '#6B7280',
    inverse: '#FFFFFF',
  },
  accent: darkColors.accent,
  border: {
    subtle: 'rgba(11, 12, 16, 0.08)',
    default: 'rgba(11, 12, 16, 0.14)',
    active: 'rgba(124, 58, 237, 0.45)',
    focus: '#7C3AED',
  },
  semantic: darkColors.semantic,
  interactive: {
    hover: 'rgba(11, 12, 16, 0.04)',
    active: 'rgba(11, 12, 16, 0.08)',
    disabledBg: 'rgba(11, 12, 16, 0.04)',
    disabledText: 'rgba(11, 12, 16, 0.32)',
  },
  gradients: darkColors.gradients,
} as const;

export const colors = darkColors;
export type ColorPalette = typeof darkColors;

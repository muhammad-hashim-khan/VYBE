export const vybeTokens = {
  colors: {
    bg: {
      primary: '#050507',
      charcoal: '#0B0C10',
      graphite: '#14161F',
    },
    text: {
      primary: '#F5F6FA',
      secondary: '#A1A6B8',
      muted: '#6B7280',
    },
    accent: {
      violet: '#7C3AED',
      purple: '#A855F7',
      blue: '#3B82F6',
      cyan: '#06B6D4',
    },
    border: {
      subtle: 'rgba(255, 255, 255, 0.08)',
      focus: '#8B5CF6',
    },
  },
  typography: {
    sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
  },
  radius: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    full: '9999px',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
} as const;

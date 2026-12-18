export const fontFamily = {
  sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const typography = {
  display: { fontSize: 36, lineHeight: 44, letterSpacing: -0.75, fontWeight: '700' },
  pageHeading: { fontSize: 28, lineHeight: 36, letterSpacing: -0.5, fontWeight: '700' },
  sectionHeading: { fontSize: 20, lineHeight: 28, letterSpacing: -0.25, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 24, letterSpacing: 0, fontWeight: '400' },
  secondary: { fontSize: 14, lineHeight: 20, letterSpacing: 0, fontWeight: '400' },
  caption: { fontSize: 12, lineHeight: 16, letterSpacing: 0.2, fontWeight: '500' },
  label: { fontSize: 12, lineHeight: 16, letterSpacing: 0.4, fontWeight: '600' },
  button: { fontSize: 14, lineHeight: 20, letterSpacing: 0.1, fontWeight: '600' },
  // Flat scale for convenience
  fontFamily,
  fontWeight,
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 36,
  },
} as const;

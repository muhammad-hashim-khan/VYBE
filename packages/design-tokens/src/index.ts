export * from './colors';
export * from './typography';
export * from './spacing';
export * from './radius';
export * from './shadows';
export * from './animations';

import { colors, darkColors, lightColors } from './colors';
import { typography } from './typography';
import { spacing, containers, breakpoints, zIndex } from './spacing';
import { radii, borderWidths } from './radius';
import { shadows, elevation } from './shadows';
import { animations } from './animations';

export const theme = {
  colors,
  darkColors,
  lightColors,
  typography,
  spacing,
  containers,
  breakpoints,
  zIndex,
  radii,
  borderWidths,
  shadows,
  elevation,
  animations,
} as const;

export type VybeTheme = typeof theme;

export const animations = {
  duration: {
    instant: 100,
    fast: 180,
    normal: 260,
    slow: 400,
  },
  easing: {
    standard: [0.22, 1, 0.36, 1] as const,
    enter: [0, 0, 0.2, 1] as const,
    exit: [0.4, 0, 1, 1] as const,
  },
  spring: {
    snappy: { stiffness: 420, damping: 32, mass: 0.8 },
    gentle: { stiffness: 260, damping: 26, mass: 1 },
  },
} as const;

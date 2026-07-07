/**
 * Typography System
 * Centralized typography architecture for the Control Activity application
 */

// Font Family System
export const fontFamily = {
  sans: [
    'var(--font-sans)',
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'Roboto',
    'Helvetica Neue',
    'Arial',
    'sans-serif',
  ],
} as const;

// Heading Scale
export const headingScale = {
  h1: {
    fontSize: '2.25rem',
    lineHeight: '2.5rem',
    fontWeight: '700',
    letterSpacing: '-0.025em',
  },
  h2: {
    fontSize: '1.875rem',
    lineHeight: '2.25rem',
    fontWeight: '600',
    letterSpacing: '-0.025em',
  },
  h3: {
    fontSize: '1.5rem',
    lineHeight: '2rem',
    fontWeight: '600',
    letterSpacing: '-0.025em',
  },
  h4: {
    fontSize: '1.25rem',
    lineHeight: '1.75rem',
    fontWeight: '600',
    letterSpacing: '-0.025em',
  },
  h5: {
    fontSize: '1.125rem',
    lineHeight: '1.5rem',
    fontWeight: '600',
    letterSpacing: '-0.025em',
  },
  h6: {
    fontSize: '1rem',
    lineHeight: '1.5rem',
    fontWeight: '600',
    letterSpacing: '-0.025em',
  },
} as const;

// Body Scale
export const bodyScale = {
  lg: {
    fontSize: '1.125rem',
    lineHeight: '1.75rem',
    fontWeight: '400',
  },
  md: {
    fontSize: '1rem',
    lineHeight: '1.5rem',
    fontWeight: '400',
  },
  sm: {
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    fontWeight: '400',
  },
} as const;

// Caption Scale
export const captionScale = {
  caption: {
    fontSize: '0.75rem',
    lineHeight: '1rem',
    fontWeight: '400',
  },
  label: {
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    fontWeight: '500',
  },
  helperText: {
    fontSize: '0.75rem',
    lineHeight: '1rem',
    fontWeight: '400',
  },
} as const;

// Font Weight Scale
export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

// Line Height Scale
export const lineHeight = {
  tight: '1.25',
  normal: '1.5',
  relaxed: '1.75',
} as const;

// Letter Spacing
export const letterSpacing = {
  tight: '-0.025em',
  normal: '0',
  wide: '0.025em',
} as const;

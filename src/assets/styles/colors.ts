export const lightColors = {
  background: '#f4f5f7',
  secondaryBackground: '#e0f2fe',
  translucent: {
    white: '#ffffff33',
  },

  blue: {
    500: '#2563eb',
    700: '#1d4ed8',
    link: '#2E78B7',
    primary: '#1d4ed8',
  },
  gradientHeader: {
    100: '#dc2626',
    200: '#b91c1c',
  },
  gradientRarity: {
    commom: {
      100: '#64748b',
      200: '#475569',
    },
    uncommon: {
      100: '#22c55e',
      200: '#16a34a',
    },
    rare: {
      100: '#3b82f6',
      200: '#2563eb',
    },
    epic: {
      100: '#a855f7',
      200: '#9333ea',
    },
    legendary: {
      100: '#fbbf24',
      200: '#f59e0b',
    },
  },

  gray: {
    50: '#FAFAFA',
    100: '#F4F4F5',
    200: '#E4E4E7',
    300: '#D4D4D8',
    400: '#A1A1AA',
    500: '#71717A',
    600: '#52525B',
    700: '#3F3F46',
    800: '#27272A',
    900: '#18181B',
    950: '#09090B',
  },
  yellow: {
    600: '#F59E0B',
  },
  white: '#FFFFFF',
  brand: {
    primary: '#dc2626', // CTAs — red-600
    keepr: '#dc2626', // wordmark — red-600
    keeprBright: '#ef4444', // destaque — red-500
    logoBg: '#b91c1c', // disco da logo — red-700
  },
  green: {
    300: '#2DD4BF',
    500: '#22C55E',
    600: '#16A34A',
    700: '#15803D',
    800: '#009148',
    900: '#042F2E',
  },
  backgroundLight: '#f9fafb', // tela inicial
  red: {
    100: '#FEE2E2',
    400: '#f87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
    error: '#DC2626',
    subtle15: 'rgba(220, 38, 38, 0.15)',
    subtle30: 'rgba(220, 38, 38, 0.3)',
  },

  inputField: {
    border: '#F3F4F6',
    borderError: '#FECACA',
    background: '#FFFFFF',
    backgroundError: '#FEF2F2',
    text: '#364153',
    placeholder: 'rgba(54, 65, 83, 0.5)',
    disabled: 'rgba(54, 65, 83, 0.1)',
  },
  text: {
    heading: '#101828',
    body: '#364153',
    muted: '#6A7282',
  },
};

export const colors = { ...lightColors };

export type AppColors = typeof lightColors;
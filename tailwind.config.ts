import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

import { lightColors } from './src/assets/styles/colors'
import { darkColors } from './src/assets/styles/darkColors'

const light = lightColors
const dark = darkColors

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ...lightColors,
        landing: {
          red: '#E8192C',
          'red-dark': '#B50F1F',
          'red-glow': 'rgba(232, 25, 44, 0.3)',
          bg: '#0A0A0A',
          card: '#111111',
          'card-2': '#181818',
          text: '#F5F5F5',
          muted: '#888888',
          border: 'rgba(255,255,255,0.07)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'system-ui', 'sans-serif'],
        landing: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'keepr-header': `linear-gradient(90deg, ${light.gradientHeader[100]} 0%, ${light.gradientHeader[200]} 100%)`,
      },
      boxShadow: {
        'logo-disc': '0 4px 14px rgba(185, 28, 28, 0.35)',
        card: 'var(--shadow-card)',
      },
      backgroundColor: {
        'surface-page': 'var(--color-surface-page)',
        'surface-card': 'var(--color-surface-card)',
      },
      borderColor: {
        surface: 'var(--color-border-card)',
      },
      textColor: {
        'surface-heading': 'var(--color-text-heading)',
        'surface-body': 'var(--color-text-body)',
        'surface-muted': 'var(--color-text-muted)',
      },
      keyframes: {
        'keepr-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        'landing-fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'keepr-pulse': 'keepr-pulse 2s ease-in-out infinite',
        'landing-1': 'landing-fade-up 0.6s ease forwards 0.1s',
        'landing-2': 'landing-fade-up 0.7s ease forwards 0.25s',
        'landing-3': 'landing-fade-up 0.7s ease forwards 0.4s',
        'landing-4': 'landing-fade-up 0.7s ease forwards 0.55s',
        'landing-5': 'landing-fade-up 0.7s ease forwards 0.65s',
        'landing-6': 'landing-fade-up 0.9s ease forwards 0.7s',
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ':root': {
          '--color-surface-page': light.background,
          '--color-surface-card': light.white,
          '--color-border-card': light.gray[200],
          '--color-text-heading': light.text.heading,
          '--color-text-body': light.text.body,
          '--color-text-muted': light.text.muted,
          '--shadow-card':
            '0 1px 3px rgba(16, 24, 40, 0.08), 0 12px 32px rgba(16, 24, 40, 0.06)',
        },
        '.dark': {
          '--color-surface-page': dark.background,
          '--color-surface-card': dark.gray[50],
          '--color-border-card': dark.gray[200],
          '--color-text-heading': dark.text.heading,
          '--color-text-body': dark.text.body,
          '--color-text-muted': dark.text.muted,
          '--shadow-card':
            '0 1px 3px rgba(0, 0, 0, 0.5), 0 12px 40px rgba(0, 0, 0, 0.38)',
        },
      })
    }),
  ],
} satisfies Config

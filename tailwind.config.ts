import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/**/*.{ts,tsx}',
    './.storybook/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors (maps to your tokens)
        'brand-red': 'var(--color-brand-oc-red, #CE1126)',
        'brand-pink': 'var(--color-brand-oc-pink, #D40F7D)',
        'brand-black': 'var(--color-brand-oc-black, #000000)',

        // Backgrounds
        'bg-white': 'var(--color-background-white, #FFFFFF)',
        'bg-gray': 'var(--color-background-gray, #E6E6E6)',
        'bg-web': 'var(--color-background-web, #F8F8F8)',

        // Text colors
        'text-primary': 'var(--color-text-primary-gray, #333333)',
        'text-secondary': 'var(--color-text-secondary-gray, #6D6D6D)',

        // System colors (examples)
        'system-red': {
          primary: 'var(--color-system-red-primary, #940420)',
          dark: 'var(--color-system-red-dark, #660014)',
          light: 'var(--color-system-red-light, #F7DBDB)',
        },
        'system-green': {
          primary: 'var(--color-system-green-primary, #085D0F)',
          dark: 'var(--color-system-green-dark, #053B05)',
          light: 'var(--color-system-green-light, #D7F9D7)',
        },

        // Data colors
        'data-gray': {
          core: 'var(--color-data-gray-core, #959595)',
          tint1: 'var(--color-data-gray-tint-1, #D1D1D1)',
          tint2: 'var(--color-data-gray-tint-2, #BCBCBC)',
          tint3: 'var(--color-data-gray-tint-3, #A8A8A8)',
          shade1: 'var(--color-data-gray-shade-1, #6D6D6D)',
          shade2: 'var(--color-data-gray-shade-2, #585858)',
        },
      },
      boxShadow: {
        'elevation-tooltip': 'var(--elevation-tooltip, 0 0 4px 0 rgba(0, 0, 0, 0.22))',
        'elevation-flyout': 'var(--elevation-flyout, 0 4px 8px -2px rgba(0, 0, 0, 0.25))',
        'elevation-block-link': 'var(--elevation-block-link, 0 12px 15px 0 rgba(0, 0, 0, 0.20))',
        'elevation-modal': 'var(--elevation-modal, 0 -1px 10px 0 rgba(0, 0, 0, 0.40))',
      },
      fontFamily: {
        oswald: ['OC_Oswald', 'sans-serif'],
        roboto: ['OC_Roboto', 'sans-serif'],
      },
      fontSize: {
        'h1-desktop': ['40px', { lineHeight: '42px', fontWeight: '600' }],
        'h1-regular': ['32px', { lineHeight: '34px', fontWeight: '600' }],
        'h2-desktop': ['24px', { lineHeight: '24px', fontWeight: '700' }],
        'body-desktop': ['16px', { lineHeight: '18px', fontWeight: '400' }],
        'body-small': ['14px', { lineHeight: '18px', fontWeight: '400' }],
      },
    },
  },
  plugins: [],
} satisfies Config;

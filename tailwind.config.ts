import type { Config } from 'tailwindcss';

/**
 * Brand palette. `emerald` and `slate` are remapped (not extended) so every
 * existing utility class picks up the flag-green ink and the green-tinted
 * neutrals without touching each component.
 */
const pine = {
  50: '#F0F6F2', 100: '#DCEBE1', 200: '#B9D6C3', 300: '#9CCFAD', 400: '#6FB588',
  500: '#2F7A4B', 600: '#17633A', 700: '#0C5230', 800: '#05482A', 900: '#01411C', 950: '#032B15',
};
const mist = {
  50: '#F3F6F4', 100: '#E9EFEB', 200: '#D9E2DC', 300: '#BECBC3', 400: '#84958B',
  500: '#5C6D63', 600: '#46564D', 700: '#33423A', 800: '#26352D', 900: '#16211B', 950: '#0D1610',
};

const config: Config = {
  content: ['./src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}', './src/lib/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: { emerald: pine, slate: mist, gold: { 300: '#F7C948', 400: '#F2A900', 500: '#D99500' } },
      fontFamily: {
        sans: ['var(--font-sans)', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['var(--font-sans)', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'sans-serif'],
      },
      borderRadius: { md: '4px', lg: '6px', xl: '8px', '2xl': '10px', '3xl': '12px' },
      boxShadow: { '2xs': 'none', xs: 'none' },
    },
  },
  plugins: [require('@tailwindcss/typography'), require('tailwindcss-animate')],
};
export default config;

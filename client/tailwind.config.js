/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#16587B', dark: '#0E3D57', tint: '#E3EEF5' },
        secondary: '#84B3CE',
        cream: { DEFAULT: '#F5EEDD', dark: '#E8DFC8' },
        ink: { DEFAULT: '#12303F', soft: '#4A6676', muted: '#8FA3AF' },
        success: { DEFAULT: '#1F7A47', bg: '#E4F3EA' },
        warning: { DEFAULT: '#9A6200', bg: '#FCF1D6' },
        danger: { DEFAULT: '#B93030', bg: '#FBE7E7' },
      },
      fontSize: {
        body: ['1.125rem', { lineHeight: '1.75rem' }],
        caption: ['1rem', { lineHeight: '1.5rem' }],
        h3: ['1.25rem', { lineHeight: '1.75rem' }],
        h2: ['1.375rem', { lineHeight: '1.875rem' }],
        h1: ['1.75rem', { lineHeight: '2.25rem' }],
        display: ['2.25rem', { lineHeight: '2.75rem' }],
      },
      minHeight: { tap: '48px', comfort: '56px' },
      borderRadius: { sm: '8px', md: '12px', lg: '16px', xl: '24px' },
      boxShadow: {
        card: '0 2px 8px rgba(22,88,123,0.10)',
        float: '0 8px 24px rgba(22,88,123,0.18)',
      },
      fontFamily: {
        sans: ['Poppins', 'Atkinson Hyperlegible', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

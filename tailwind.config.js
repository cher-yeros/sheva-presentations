/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#17304D',
        gold: '#D4A02C',
        slate: '#5B7083',
        panel: '#EEF2F7',
        border: '#DDE3EA',
        muted: '#8FA3B8',
        green: '#1F8A70',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(23, 48, 77, 0.06)',
      },
      letterSpacing: {
        eyebrow: '0.2em',
      },
      fontSize: {
        eyebrow: ['16px', { lineHeight: '1.2', letterSpacing: '0.2em' }],
        body: ['24px', { lineHeight: '1.4' }],
        'card-title': ['32px', { lineHeight: '1.25' }],
        'slide-title': ['56px', { lineHeight: '1.15' }],
        hero: ['88px', { lineHeight: '1.05' }],
      },
    },
  },
  plugins: [],
}

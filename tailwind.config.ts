import type { Config } from 'tailwindcss';

// Tema gelap modern: charcoal biru-keabuan dengan aksen emas.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    borderRadius: {
      none: '0',
      sm: '6px',
      DEFAULT: '10px',
      md: '12px',
      lg: '16px',
      xl: '20px',
      '2xl': '28px',
      full: '9999px',
    },
    extend: {
      colors: {
        bg: '#0c0c0f',
        surface: { DEFAULT: '#15151a', 2: '#1d1d24', 3: '#26262f' },
        line: '#2a2a33',
        gold: { DEFAULT: '#e0b04a', light: '#f3d27e', dark: '#b88a2c' },
        ink: '#f1f1f4',
        muted: '#9b9ba8',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'wp-sm': '0 1px 2px rgba(0,0,0,.35)',
        wp: '0 4px 14px rgba(0,0,0,.40)',
        'wp-lg': '0 14px 40px rgba(0,0,0,.55)',
        glow: '0 0 0 1px rgba(224,176,74,.35), 0 8px 30px rgba(224,176,74,.18)',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'slide-up': { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pop: { '0%': { opacity: '0', transform: 'scale(.92)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
      },
      animation: {
        'fade-in': 'fade-in .35s ease-out both',
        'slide-up': 'slide-up .45s cubic-bezier(.2,.8,.2,1) both',
        pop: 'pop .28s cubic-bezier(.2,.8,.2,1) both',
        float: 'float 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;

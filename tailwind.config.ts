import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void:     '#050507',
        obsidian: '#0C0C10',
        carbon:   '#141418',
        smoke:    '#1E1E24',
        ash:      '#2E2E38',
        bone:     '#E8E0D0',
        fog:      '#9A9590',
        ghost:    '#4A4A52',
        crimson:  '#8B1A1A',
        ember:    '#C14A00',
        amber:    '#B8860B',
        gold:     '#D4A017',
        silver:   '#A8A9B0',
        iron:     '#6B6B75',
      },
      fontFamily: {
        display:    ['"Bebas Neue"', '"Barlow Condensed"', 'sans-serif'],
        condensed:  ['"Barlow Condensed"', 'sans-serif'],
        body:       ['"Barlow"', 'sans-serif'],
        editorial:  ['"EB Garamond"', 'Georgia', 'serif'],
        data:       ['"Courier Prime"', '"Courier New"', 'monospace'],
      },
      boxShadow: {
        'glow-crimson': '0 0 20px rgba(139, 26, 26, 0.25)',
        'glow-ember':   '0 0 20px rgba(193, 74, 0, 0.20)',
        'glow-gold':    '0 0 20px rgba(212, 160, 23, 0.20)',
      },
      animation: {
        'pulse-slow':   'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-up':      'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-left':   'slideLeft 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'draw-line':    'drawLine 0.6s ease-out forwards',
        'shimmer':      'shimmer 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:     { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideLeft:  { from: { opacity: '0', transform: 'translateX(-14px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        drawLine:   { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        shimmer:    { '0%,100%': { opacity: '0.5' }, '50%': { opacity: '1' } },
      },
      transitionTimingFunction: {
        'cinematic': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
export default config;

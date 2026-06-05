import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0c0e10',
          card: '#131820',
          elevated: '#1a2030',
          deep: '#080a0c',
        },
        accent: {
          amber: '#f59e0b',
          orange: '#f97316',
          red: '#dc2626',
          green: '#16a34a',
        },
        border: {
          subtle: 'rgba(255,255,255,0.06)',
          amber: 'rgba(245,158,11,0.25)',
          strong: 'rgba(255,255,255,0.12)',
        },
        text: {
          primary: '#f1f5f9',
          secondary: '#94a3b8',
          muted: '#475569',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 20px rgba(0,0,0,0.5)',
        amber: '0 0 30px rgba(245,158,11,0.25)',
        'amber-sm': '0 0 12px rgba(245,158,11,0.2)',
        'orange-glow': '0 0 40px rgba(249,115,22,0.2)',
        'inset-top': 'inset 0 1px 0 rgba(255,255,255,0.05)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseAmber: {
          '0%, 100%': { opacity: '0.7', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        ticker: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-100%)' },
        },
        scanline: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 100px' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'pulse-amber': 'pulseAmber 1.8s ease-in-out infinite',
        'pulse-red': 'pulseAmber 1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

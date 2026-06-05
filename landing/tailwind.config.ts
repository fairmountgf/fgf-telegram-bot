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
          primary: '#0a0a0f',
          card: '#12121a',
          elevated: '#1a1a2e',
        },
        accent: {
          blue: '#00d4ff',
          green: '#00ff88',
          orange: '#ff6b35',
        },
        border: {
          subtle: 'rgba(255,255,255,0.08)',
          glow: 'rgba(0,212,255,0.3)',
        },
        text: {
          primary: '#ffffff',
          secondary: 'rgba(255,255,255,0.6)',
          muted: 'rgba(255,255,255,0.35)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        glass: '12px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
        'glow-blue': '0 0 24px rgba(0,212,255,0.4)',
        'glow-green': '0 0 24px rgba(0,255,136,0.4)',
        'glow-orange': '0 0 24px rgba(255,107,53,0.4)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        dotFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'dot-float': 'dotFloat 3s ease-in-out infinite',
      },
      backgroundImage: {
        'grid-pattern':
          'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      backgroundSize: {
        'grid-sm': '30px 30px',
      },
    },
  },
  plugins: [],
};

export default config;

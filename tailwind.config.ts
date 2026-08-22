import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#09090b',
        ink: '#ffffff',
        'ink-dim': '#d1d5db',
        'ink-faint': '#9ca3af',
        accent: '#3b82f6',
        'accent-2': '#8b5cf6',
      },
      fontFamily: {
        display: ['var(--font-space)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      backdropBlur: { xs: '2px' },
      borderRadius: { xl2: '18px' },
      animation: {
        'pulse-slow': 'pulse 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 60px rgba(79, 70, 229, 0.24)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(79,70,229,0.18), transparent 35%), radial-gradient(circle at bottom right, rgba(7,89,133,0.18), transparent 25%)',
      },
      colors: {
        surface: '#0F172A',
        panel: 'rgba(255,255,255,0.06)',
      },
    },
  },
  plugins: [],
};

export default config;

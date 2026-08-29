import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        pitch: {
          50: '#f4f7fb',
          100: '#eaf0f7',
          200: '#d7e3f0',
          300: '#bdd0e8',
          400: '#8eaecb',
          500: '#5d87b2',
          600: '#3d678f',
          700: '#2c4f6f',
          800: '#203b58',
          900: '#182d45'
        }
      },
      boxShadow: {
        soft: '0 12px 40px rgba(13, 31, 53, 0.12)'
      }
    }
  },
  plugins: []
};

export default config;

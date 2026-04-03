import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0f7ff',
          100: '#e0efff',
          500: '#1a6fc4',
          600: '#1558a0',
          700: '#0f4280',
          800: '#0a2e5c',
          900: '#061a38',
        },
        gold: {
          400: '#e8b84b',
          500: '#d4a017',
          600: '#b8880f',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Noto Sans TC', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config

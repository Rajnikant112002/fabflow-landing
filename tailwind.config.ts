import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        barlow: ['var(--font-barlow)', 'sans-serif'],
        dm: ['var(--font-dm)', 'sans-serif'],
      },
      colors: {
        orange: {
          DEFAULT: '#E8500A',
          tint: '#FEF0E9',
        },
        section: '#F5F4F0',
        border: '#E8E6E0',
        muted: '#555555',
        hint: '#999999',
      },
    },
  },
  plugins: [],
}

export default config

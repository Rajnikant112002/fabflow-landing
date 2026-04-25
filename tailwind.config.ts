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
        navy: '#0A2540',
        orange: {
          DEFAULT: '#F97316',
          hover: '#EA6C0A',
          tint: '#FFF7ED',
        },
        muted: '#6B7280',
        border: '#E5E7EB',
        section: '#E5E7EB',
      },
    },
  },
  plugins: [],
}

export default config

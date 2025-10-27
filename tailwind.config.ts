import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: '#3b82f6', dark: '#1e40af' } }
    }
  },
  plugins: []
} satisfies Config


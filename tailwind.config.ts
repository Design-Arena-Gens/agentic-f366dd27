import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        space: {
          black: '#0b0d10',
          gray: '#14171a',
          steel: '#2a2f36',
          silver: '#a1a7b3',
          blue: '#0ea5e9'
        }
      }
    }
  },
  plugins: []
}
export default config

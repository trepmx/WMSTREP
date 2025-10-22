
import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#404F64',
        'brand-secondary': '#666666',
        'brand-bg': '#FFFFFF'
      }
    }
  },
  plugins: []
}
export default config

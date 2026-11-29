/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#173F35', 800: '#1E4B40', 700: '#255A4C' },
        sage: { DEFAULT: '#477A60', 100: '#E3EEE7', 200: '#C9DDD0', 400: '#6B9A82' },
        cream: { DEFAULT: '#F7F4EA', 200: '#EFEADA', 300: '#E4DEC8' },
        gold: { DEFAULT: '#D6A85F', 100: '#F6EBD3', 600: '#B88A42' },
        ink: '#26352D',
        coral: '#D45F5F', // logo only
      },
      fontFamily: { sans: ['Poppins', 'system-ui', 'sans-serif'] },
      borderRadius: { xl2: '1.25rem', xl3: '1.75rem' },
      boxShadow: {
        card: '0 1px 2px rgba(23,63,53,.05), 0 8px 24px -12px rgba(23,63,53,.18)',
        lift: '0 2px 4px rgba(23,63,53,.06), 0 18px 36px -14px rgba(23,63,53,.28)',
      },
      keyframes: {
        rise: { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'none' } },
        pop: { from: { opacity: 0, transform: 'scale(.96)' }, to: { opacity: 1, transform: 'none' } },
        scan: { '0%,100%': { top: '8%' }, '50%': { top: '88%' } },
      },
      animation: {
        rise: 'rise .5s cubic-bezier(.2,.7,.2,1) both',
        pop: 'pop .2s ease-out both',
        scan: 'scan 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

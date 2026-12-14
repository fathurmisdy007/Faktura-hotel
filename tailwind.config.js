/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './*.html',
    './js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F3EA',
        cream: '#EAE5D6',
        forest: '#24382D',
        olive: '#68735A',
        gold: '#B6A17A',
        charcoal: '#181818',
        white: '#FFFFFF'
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        script: ['Pinyon Script', 'cursive'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif']
      },
      boxShadow: {
        editorial: '0 24px 60px rgba(24, 24, 24, 0.08)',
        card: '0 14px 40px rgba(36, 56, 45, 0.07)'
      }
    }
  },
  plugins: []
};

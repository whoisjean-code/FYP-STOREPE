/** Configuración de Tailwind CSS v3 para FYP Store.
 *  Recompilar tras cambiar clases en index.html o app.js:
 *  npx tailwindcss@3 -i ./tailwind.input.css -o ./tailwind.css --minify
 */
module.exports = {
  content: ['./index.html', './popping-jacky.html', './app.js'],
  theme: {
    extend: {
      colors: {
        ink: '#1A1A1A', navy: '#141414', electric: '#9C7A23', cream: '#FAF6EC',
        gold: { DEFAULT: '#D4AF37', light: '#F1D27A', dark: '#9C7A23' },
        mango: '#F97316', fresa: '#E11D48', durazno: '#16A34A', lychee: '#0284C7'
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  }
};

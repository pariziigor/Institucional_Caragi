/** @type {import('tailwindcss').Config} */
// As cores vêm de variáveis CSS (canais RGB), preenchidas a partir de src/config/site.config.js.
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Cantos retos, sem arredondamento.
    borderRadius: {
      none: '0', sm: '0', DEFAULT: '0', md: '0', lg: '0', xl: '0', xl2: '0', '2xl': '0', '3xl': '0', full: '0',
    },
    extend: {
      colors: {
        primary: token('primary'), // Bordô #4A1D22
        secondary: token('secondary'), // Bordô médio
        accent: token('accent'), // Bordô de destaque
        'accent-light': token('accent-light'), // Areia clara (destaques sobre fundo escuro)
        sand: token('sand'), // Fundo claro neutro
        paper: token('paper'), // Cinza quente
        ink: token('ink'), // Grafite
        muted: token('muted'), // texto secundário
        dark: token('dark'), // Bordô profundo
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        logo: ['"Cormorant Garamond"', 'Georgia', 'serif'], // apenas no logotipo
      },
      fontSize: {
        display: ['clamp(2.25rem, 3.9vw, 3.5rem)', { lineHeight: '1.06', letterSpacing: '-0.03em' }],
        h1: ['clamp(2.25rem, 4.4vw, 3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        h2: ['clamp(1.75rem, 3.2vw, 2.625rem)', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
        h3: ['clamp(1.25rem, 1.8vw, 1.5rem)', { lineHeight: '1.25', letterSpacing: '-0.015em' }],
        lead: ['clamp(1rem, 1.3vw, 1.125rem)', { lineHeight: '1.75' }],
      },
    },
  },
  plugins: [],
};

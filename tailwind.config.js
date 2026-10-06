/** @type {import('tailwindcss').Config} */
module.exports = {
  // Evita conflito de reset com Angular Material
  corePlugins: {
    preflight: false,
  },
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        java: {
          orange: '#f89820',
          dark: '#1a1a2e',
          surface: '#16213e',
          card: '#0f3460',
          accent: '#e94560',
        },
      },
      fontFamily: {
        // JetBrains Mono para código — familiar ao dev Java
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
        sans: ['"IBM Plex Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

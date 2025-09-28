/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 15%, 95%)',
        text: 'hsl(220, 15%, 20%)',
        accent: 'hsl(16, 90%, 55%)',
        primary: 'hsl(210, 90%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 15%, 20%, 0.08)',
      },
      maxWidth: {
        'container': '576px',
      },
    },
  },
  plugins: [],
}
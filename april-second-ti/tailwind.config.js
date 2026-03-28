/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bubble: {
          blue: "#E0F2FE", // Sky 100
          pink: "#FDF2F8", // Pink 50
          main: "#BAE6FD", // Sky 200
          rose: "#FCE7F3", // Pink 100
          text: "#334155", // Slate 700
        }
      },
      fontFamily: {
        sans: ['Quicksand', 'sans-serif'],
        bubble: ['Comfortaa', 'cursive'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-30px) rotate(5deg)' },
        },
        pulseSoft: {
          '0%, 100%': { transform: 'scale(1)', opacity: 0.8 },
          '50%': { transform: 'scale(1.05)', opacity: 1 },
        }
      }
    },
  },
  plugins: [],
}

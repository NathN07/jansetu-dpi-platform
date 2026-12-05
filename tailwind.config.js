/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c'
        },
        
        indiaGreen: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534'
        },
        
        jan: {
          ink: '#1B2433',
          navy: '#14213D',
          gold: '#B8862B',
          goldSoft: '#F3EBDD',
          sage: '#2F6F57',
          mist: '#F6F5F1',
          line: '#E4E1D8'
        },
        
        ashokaNavy: {
          800: '#002663',
          900: '#001a44',
          950: '#000f2b'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}

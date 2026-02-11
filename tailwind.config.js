/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        kredz: {
          primary: '#4f46e5',
          secondary: '#22c55e',
          accent: '#f97316'
        }
      },
      boxShadow: {
        'soft-glow': '0 18px 45px rgba(15, 23, 42, 0.8)'
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease-out',
        pulseSlow: 'pulseSlow 1.8s ease-in-out infinite'
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        pulseSlow: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.65, transform: 'scale(0.98)' }
        }
      }
    }
  },
  plugins: []
};


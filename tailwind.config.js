/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'simflo-purple': '#7B54FA',
        'simflo-text': '#1E1E1E',
        'simflo-text-secondary': '#606060',
        'simflo-border': '#E0E0E0',
        'simflo-bg-secondary': '#F7F7F7',
        'simflo-success': '#28A745',
        'simflo-warning': '#FFC107',
        'simflo-error': '#DC3545'
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif']
      },
      spacing: {
        '2': '8px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px'
      },
      borderRadius: {
        'simflo-card': '12px',
        'simflo-button': '8px',
        'simflo-avatar': '999px'
      }
    },
  },
  plugins: [],
}


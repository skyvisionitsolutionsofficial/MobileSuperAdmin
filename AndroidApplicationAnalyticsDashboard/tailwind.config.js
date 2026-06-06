/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['DM Sans', 'sans-serif'],
        display: ['Sora', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#1A56DB',
          dark:    '#1342B3',
          light:   '#EBF2FF',
        },
        success:  '#0E9F6E',
        warning:  '#FF8800',
        danger:   '#F05252',
        neutral: {
          900: '#111928',
          800: '#1F2A37',
          700: '#374151',
          500: '#6B7280',
          400: '#9CA3AF',
          200: '#E5E7EB',
          100: '#F3F4F6',
          50:  '#F9FAFB',
        },
      },
      boxShadow: {
        card:  '0 4px 6px rgba(0,0,0,0.07)',
        lg:    '0 10px 24px rgba(0,0,0,0.10)',
        xl:    '0 20px 40px rgba(0,0,0,0.14)',
        drawer:'0 -4px 40px rgba(0,0,0,0.18)',
      },
      animation: {
        'fade-in':       'fadeIn 0.2s ease-out',
        'slide-in-right':'slideInRight 0.3s cubic-bezier(0.16,1,0.3,1)',
        'slide-up':      'slideUp 0.25s ease-out',
        'pulse-soft':    'pulseSoft 1.8s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:       { from:{ opacity:0 }, to:{ opacity:1 } },
        slideInRight: { from:{ transform:'translateX(100%)' }, to:{ transform:'translateX(0)' } },
        slideUp:      { from:{ transform:'translateY(8px)', opacity:0 }, to:{ transform:'translateY(0)', opacity:1 } },
        pulseSoft:    { '0%,100%':{ opacity:1 }, '50%':{ opacity:0.5 } },
      },
    },
  },
  plugins: [],
};

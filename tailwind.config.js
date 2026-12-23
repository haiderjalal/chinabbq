/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        floaty: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
      },
      animation: {
        marquee: 'marquee 36s linear infinite',
        floaty: 'floaty 7s ease-in-out infinite',
      },
      colors: {
        ember: {
          50: '#fdf6ed', 100: '#fbe8cf', 200: '#f6cd9d', 300: '#efac63',
          400: '#e88a38', 500: '#e26e1e', 600: '#cc5614', 700: '#aa3e12',
          800: '#8a3315', 900: '#712a14',
        },
        smoke: {
          50: '#f7f6f4', 100: '#ece9e4', 200: '#d5cfc6', 300: '#b9af9f',
          400: '#a2937e', 500: '#8f806a', 600: '#7a6b58', 700: '#61564a',
          800: '#3e3830', 900: '#262220', 950: '#161412',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        zh: ['"Noto Sans SC"', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

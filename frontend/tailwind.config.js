/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        indigoBrand: {
          DEFAULT: '#4B3F72',
          dark: '#3A3059',
          soft: '#EFEBF7'
        },
        amberCta: {
          DEFAULT: '#F5A623',
          hover: '#E09415',
          soft: '#FFF5E5'
        },
        softGray: '#F8F9FA',
        slateDark: '#1F2937',
        slateMuted: '#4B5563',
        cream: {
          DEFAULT: '#FAF9F6',
          sand: '#F2EFE9'
        },
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F7F5F0'
        },
        emeraldBrand: {
          DEFAULT: '#0F5132',
          dark: '#093621',
          soft: '#E6F2EC'
        },
        coral: {
          DEFAULT: '#E85D04',
          hover: '#CF5000',
          soft: '#FFF1E8'
        },
        ink: {
          primary: '#1F2937',
          secondary: '#4B5563',
          muted: '#6B7280'
        },
        line: {
          subtle: '#E5E7EB'
        }
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        card: '1rem',
        control: '0.75rem'
      },
      boxShadow: {
        editorial: '0 10px 25px -10px rgba(31, 41, 55, 0.08)',
        'editorial-hover': '0 18px 36px -12px rgba(75, 63, 114, 0.16)',
        floating: '0 16px 36px -8px rgba(31, 41, 55, 0.14)'
      }
    }
  },
  plugins: []
};

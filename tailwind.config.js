const plugin = require('tailwindcss/plugin');

module.exports = {
  theme: {
    extend: {
      backgroundImage: {
        shield: 'url("../images/ico-shield.svg")',
      },
      letterSpacing: {
        normal: '0.025em'
      },
      boxShadow: {
        '3xl': '0 8px 42px 0 rgba(0, 0, 0, 0.08)',
      },
      maxWidth: {
        '8xl': '90rem',
      },
      colors: {
        transparent: 'transparent',
        current: 'currentColor',
        'darkblue': '#011632',
        'midblue': {
          DEFAULT: '#1376f8',
          '700': '#1161e4'
        },
        'skyblue': '#25b4f8',
        'lightblue': '#e6f6fe',
        'secondary': '#ffffff',
        'body': '#3c4959',
        'success': '#17bf28',
        'warning': '#ec942c',
        'error': '#e52323',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-headings': theme('colors.darkblue'),
            '--tw-prose-invert-headings': theme('colors.secondary'),
            '--tw-prose-body': theme('colors.body'),
            '--tw-prose-invert-body': theme('colors.secondary'),
            '--tw-prose-bullets': theme('colors.skyblue'),
            'h1 u, h2 u, h3 u, h4 u, h5 u, h6 u': {
              backgroundRepeat: 'no-repeat',
              backgroundSize: '0% 9px',
              backgroundImage: "url('../images/underline.svg')",
              backgroundPosition: 'left bottom',
              textDecoration: 'none',
              paddingBottom: '4px',
            },
          },
        },
        lg: {
          css: {
            h1: {
              fontSize: '3.45em',
              lineHeight: 1.2,
            },
            h2: {
              fontSize: '3em',
              lineHeight: 1.2,
            },
            h3: {
              fontSize: '2.625em',
              lineHeight: 1.2,
              fontWeight: 600,
            },
          },
        },
      }),
      aspectRatio: {
        'cardImageBg': '61 / 68',
      }
    },
    fontFamily: {
      'headers': ["Public Sans", 'sans-serif'],
      'body': ["DM Sans", 'sans-serif'],
    },
    wideMargins: {
      DEFAULT: '1rem',
      sm: '1.5rem',
      lg: '2rem',
      xl: '5rem',
    }
  },
  content: [
    // Look in the twig files.
    './templates/**/*.html.twig',
    // Look in the js files.
    './src/js/**/*.js',
    // A preprocess function might inject a class.
    './server_theme.theme',
    // Custom module and the Style guide may have needed classes.
    '../../../modules/custom/**/*.php',
    '../../../modules/custom/**/*.html.twig',
    '../../../modules/custom/*/js/**/*.js',
  ],
  safelist: [
    // Add here custom class names.
    // https://tailwindcss.com/docs/content-configuration#safelisting-classes
    'btn-primary',
    'max-w-sm',
    'max-w-md',
    'max-w-lg',
    'max-w-xl',
    'max-w-2xl',
    'max-w-3xl',
    'max-w-4xl',
    'max-w-5xl',
    'max-w-6xl',
    'max-w-7xl',
  ],
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('tailwindcss-animate'),
  ],
};

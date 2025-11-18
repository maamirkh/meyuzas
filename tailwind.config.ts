import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
theme: {
    extend: {
      colors: {
        eflyer: {
          dark: "#1f1f1f",         // for dark backgrounds (nav, footer)
          gray: "#4a4a4a",         // secondary dark / text
          light: "#f5f5f5",        // light bg (sections)
          accent: "#e53935",       // red-ish accent (buttons, links)
          border: "#d1d1d1",       // light border lines
          muted: "#9e9e9e",        // muted text / secondary UI elements
        },
      },
      animation: {
        blink: 'blink 1.5s infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        }
      }
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#2563eb", // blue-600
          success: "#047857", // emerald-700
        },
        slate: {
          50: "#f8fafc",
          200: "#e2e8f0",
          900: "#0f172a",
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'blink': 'blink 1.5s step-start infinite',
      },
      keyframes: {
        blink: {
          '50%': { opacity: 0 },
        }
      }
    },
  },
  plugins: [],
};

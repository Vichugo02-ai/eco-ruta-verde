import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px"
      }
    },
    extend: {
      colors: {
        celadon: "#bee6ceff",
        aquamarine: "#bcffdbff",
        aquamarine2: "#8dffcdff",
        emerald: "#68d89bff",
        shamrock: "#4f9d69ff",
        ink: {
          50: "#f5f7f8",
          100: "#eceff1",
          200: "#cfd8dc",
          300: "#b0bec5",
          400: "#90a4ae",
          500: "#607d8b",
          600: "#546e7a",
          700: "#455a64",
          800: "#37474f",
          900: "#263238"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"]
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.06)"
      }
    }
  },
  plugins: []
} satisfies Config;
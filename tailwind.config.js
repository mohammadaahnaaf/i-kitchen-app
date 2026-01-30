/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#DC2626",
        "primary-light": "#FFF5F5",
        "primary-dark": "#B91C1C",
        muted: "#6B7280",
        "muted-light": "#9CA3AF",
        border: "#E5E7EB",
        "border-dark": "#1F2937",
        card: "#FFFFFF",
        "card-dark": "#111827",
        accent: "#F59E0B",
        "accent-green": "#22C55E",
      },
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
      },
      borderRadius: {
        pill: "9999px",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

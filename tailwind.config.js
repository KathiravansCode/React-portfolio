/** @type {import('tailwindcss').Config} */
export default {
  content: [ // The two required paths
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Your custom theme extensions go here
    },
  },
  plugins: [
    // Your Tailwind plugins go here
  ],
}
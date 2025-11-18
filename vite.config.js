import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // 1. Import the React plugin

export default defineConfig({
  plugins: [
    react(), // 2. Include the React plugin
  ],
  // If you don't use the separate postcss.config.js file,
  // you would add the PostCSS config here:
  // css: {
  //   postcss: {
  //     plugins: [
  //       require('tailwindcss'),
  //       require('autoprefixer'),
  //     ],
  //   },
  // },
});
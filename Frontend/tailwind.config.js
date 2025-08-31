/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1D4ED8', // custom blue
        secondary: '#F59E0B', // amber
        accent: '#10B981', // green
      },
    },
  },
  plugins: [],
};

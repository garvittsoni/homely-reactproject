/** @type {import('tailwindcss').Config} */
 
module.exports = {
  darkMode: "class",
  content: [
  "./index.html",
  "./src/**/*.{html,js,jsx}"
  ],

  theme: {
    extend: {
      fontFamily: {
      bricolage: ['Bricolage Grotesque', 'sans-serif'],
    },
      colors: {
        homely: "#0ea579"
      }
    }
  },
  plugins: []
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    function ({ addComponents }) {
      addComponents({
        // Target the AntD Select with custom class
        ".ant-input-custom .ant-select-selector": {
          height: "2.5rem !important",
          minHeight: "2.5rem !important",
          width: "20rem !important",
          backgroundColor: "#f5f5f5 !important",
          paddingLeft: "0.75rem !important",
          paddingRight: "0.75rem !important",
        },

        // Optional: remove bottom margin of form item
        ".ant-form-item, .ant-form-item-horizontal": {
          marginBottom: "0",
        },
      });
    },
  ],
};

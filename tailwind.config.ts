import { nextui } from "@nextui-org/react";

/** @type {import('tailwindcss').Config} */
module.exports = {
  safelist: ["h-[370px]", "lg:h-[360px]"],
  content: [
    // './src/**/*.{js,ts,jsx,tsx,mdx}',
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/views/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        xl: "1360px",
      },
      colors: {
        blackColor: "#222222",
        prm: "#3D1BBA",
        Primary_app: "#872AFF",
        Dark_background: "#242B3A",
        Bodytext_color: "#9E9EAA",
        Secondary: "#F2F2FE",
        Light_background: "#FAFAFA",
        Navbar_Color: "#858991",
        Input_border: "#E6E6E6",
        clr_f9f9: "#F9F9F9",
        Clr_efef: "#EFEFEF",
        primary: "#120A44",
        default: "#F9FAFB",
        footer: "#072134",
        icon: "#154060",
        "pink-badge": "#F64459",
        ClrECF1: "#ECF1F1",
        Clrfafa: "#FAFAFA",
        ClrEEE: "#EEE",
        Clr1212: "#121212",
        Clr5BA7: "#5BA73A",
        Clr8888: "#888888",
        Clr9E9E: "#9E9EAA",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        manrope: ["Manrope", "sans-serif"],
        spaceGrotesk: ["Space Grotesk", "sans-serif"],
      },
      gridTemplateColumns: {
        galeria: "repeat(auto-fit, minmax(200px, 1fr))",
        benifits: "repeat(auto-fit, minmax(318px, 1fr))",
      },
      boxShadow: {
        newsBtnShadow: "0px 8px 60px 11px rgba(255, 255, 255, 0.75)",
        cardShadow: "0 20px 54px 0 rgba(169, 169, 169, 0.12)",
      },
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      bigDesktop: "1600px",
    },
    container: {
      center: true,
      padding: "1rem",
      screens: {
        xl: "1360px",
      },
    },
  },
  plugins: [
    nextui({
      themes: {
        light: {
          colors: {
            primary: {
              DEFAULT: "#120A44",
              foreground: "#FFFF",
            },
            danger: {
              DEFAULT: "#dc2626",
              foreground: "#FFFF",
            },
            default: {
              DEFAULT: "#F9FAFB",
              foreground: "#000",
            },
          },
        },
      },
    }),
  ],
  corePlugins: {
    container: false,
  },
};

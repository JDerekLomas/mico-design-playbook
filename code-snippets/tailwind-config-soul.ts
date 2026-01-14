/**
 * Tailwind Config for "Design with Soul"
 * Warm color palette and typography setup
 */

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm paper backgrounds
        paper: {
          50: "#FFFCF7",   // Lightest cream
          100: "#FDF8F0",  // Light cream
          200: "#F5EDE0",  // Warm white
          300: "#EDE4D3",  // Light tan
          400: "#E0D5C1",  // Medium tan
        },
        // Natural forest greens
        forest: {
          50: "#F4F7F4",
          100: "#E4EBE4",
          200: "#C8D7C8",
          300: "#A4BDA4",
          400: "#7FA37F",
          500: "#5F8659",  // Primary green
          600: "#4A6B45",
          700: "#3D5639",
          800: "#33472F",
          900: "#2B3B28",
        },
        // Warm honey/amber accents
        honey: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#D4940A",  // Primary amber
          600: "#B57A08",
          700: "#8B5E06",
          800: "#6B4904",
          900: "#4B3403",
        },
        // Earthy browns
        earth: {
          50: "#FAF7F5",
          100: "#F2EBE5",
          200: "#E8D9C0",  // Notebook lines
          300: "#D4C4A8",
          400: "#BFA98A",
          500: "#A68267",
          600: "#8B6B52",
          700: "#6F5542",
          800: "#574435",
          900: "#43342A",
        },
        // Soft ink colors (instead of pure black)
        ink: {
          50: "#F7F7F7",
          100: "#E3E3E3",
          200: "#C8C8C8",
          300: "#A4A4A4",
          400: "#818181",
          500: "#5F5340",  // Brown-tinted dark
          600: "#4A4A4A",
          700: "#3D3A36",  // Soft black
          800: "#2D2A26",
          900: "#171717",
        },
      },
      fontFamily: {
        // Display font - elegant serif
        display: ["var(--font-display)", "Georgia", "serif"],
        // Body font - clean and readable
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        // Handwriting font - personality
        handwriting: ["var(--font-handwriting)", "cursive"],
      },
      // Softer shadows
      boxShadow: {
        soft: "0 2px 8px rgba(93, 83, 64, 0.08)",
        "soft-md": "0 4px 12px rgba(93, 83, 64, 0.12)",
        "soft-lg": "0 8px 24px rgba(93, 83, 64, 0.16)",
      },
      // Organic border radius
      borderRadius: {
        organic: "0.5rem 0.75rem 0.5rem 0.75rem",
      },
    },
  },
  plugins: [],
};

export default config;

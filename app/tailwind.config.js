const neutral = { 50: '#f4f8ff', 100: '#e9f0ff', 200: '#d3def5', 300: '#b6c5e6', 400: '#5f6c95', 500: '#55628c', 600: '#42507d', 700: '#2a3766', 800: '#17244f', 900: '#0a1640', 950: '#070f2e' }
const blue = { 50: '#eef4ff', 100: '#e4edff', 200: '#cfe0ff', 300: '#a9c6ff', 400: '#5b8cff', 500: '#1550f0', 600: '#1550f0', 700: '#0b3cc4', 800: '#0a2fa0', 900: '#0a1640', 950: '#070f2e' }
const green = { 50: '#eaf8f1', 100: '#d5f1e3', 200: '#aee0c8', 300: '#7cc9a8', 400: '#2f9d73', 500: '#157a54', 600: '#147852', 700: '#0f6142', 800: '#0b4a33', 900: '#083727', 950: '#052419' }
const amber = { 50: '#fff5ec', 100: '#ffe8d6', 200: '#ffd3b0', 300: '#ffbe85', 400: '#f59e0b', 500: '#a85400', 600: '#9a4d00', 700: '#864200', 800: '#6b3500', 900: '#542a00', 950: '#3a1d00' }
const red = { 50: '#fff1f2', 100: '#ffe0e3', 200: '#ffc6cc', 300: '#ff9ca6', 400: '#e05563', 500: '#c62a3b', 600: '#b42432', 700: '#98202c', 800: '#7c1a25', 900: '#5f141c', 950: '#3d0c12' }

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Mona Sans', 'system-ui', 'sans-serif'],
        serif: ['Mona Sans', 'system-ui', 'sans-serif'],
        mono: ['Mona Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['13px', '19px'],
        sm: ['14.5px', '22px'],
        xl: ['19px', '26px'],
        '2xl': ['22px', '28px'],
        '3xl': ['24px', '29px'],
        '4xl': ['30px', '35px'],
        '5xl': ['36px', '41px'],
        '6xl': ['42px', '46px'],
      },
      colors: {
        // Tailwind scales mapped to the brand, dark enough to read on white.
        ...Object.fromEntries(['zinc', 'slate', 'gray'].map((name) => [name, neutral])),
        ...Object.fromEntries(['blue', 'indigo', 'purple', 'lime'].map((name) => [name, blue])),
        ...Object.fromEntries(['emerald', 'green', 'teal'].map((name) => [name, green])),
        ...Object.fromEntries(['amber', 'orange'].map((name) => [name, amber])),
        red,
        border: "var(--border)",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

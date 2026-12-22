import typography from '@tailwindcss/typography';

// "Revista": terracotta on cream, like an Italian design magazine. Tokens and contrast rules:
// _ribalta-src/design_planning.md §1 (the design contract). Nothing else is a brand colour.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#16130F', // warm black: text, rules, the dark band (footer)
        paper: '#F7F4EE', // cream: the ground of the whole site; also the text colour ON ink
        sand: '#EDE6DA', // surface: alternate sections, cards, comparators, empty photo frames
        // Terracotta: big figures, links, buttons, the logo dot. NEVER small text on sand (4.47:1); ok on paper (5.05:1).
        terracotta: {
          DEFAULT: '#B8401F',
          dark: '#9A3418', // hover of a terracotta button (white text 7.3:1)
        },
        // Terracotta on dark: only on ink (footer, cookie bar): 5.8:1.
        ember: '#E86A3A',
        // Warm grey: the "before" bar of a comparator and nothing else (a bar, never text).
        ash: '#8A8175',
        muted: {
          DEFAULT: '#5C554C', // secondary text on paper (6.7:1) and on sand (5.9:1)
          dark: '#CFC8BC', // secondary text on ink (11.2:1)
        },
        line: {
          DEFAULT: '#D5CEC1', // hairlines on light grounds
          dark: '#3B352E', // hairlines on ink
        },
      },
      fontFamily: {
        // Self-hosted through @fontsource (no Google CDN). Bodoni carries the opsz axis: see global.css.
        display: ['"Bodoni Moda Variable"', 'Georgia', '"Times New Roman"', 'serif'],
        logo: ['"Bodoni Moda Variable"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"Inter Variable"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        site: '1600px',
      },
    },
  },
  plugins: [typography],
};

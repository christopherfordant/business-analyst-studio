/**
 * Tailwind 3.4.17 compiles utilities only (src/tailwind.css). Base and preflight stay in the frozen
 * build src/index.css, so existing pages render exactly as before; new utility classes now work.
 */
export default {
  content: ["./index.html", "./atelier/index.html", "./src/**/*.{js,jsx}"],
  corePlugins: { preflight: false },
  theme: { extend: { colors: {
    // Dark studio palette (VISUAL_CONTRACT §2) and the legacy light variant of the simulator (isA).
    studio: {"teal": "#6DDCCF", "teal-2": "#8EE6DB", "ink": "#F0F6FC", "slate": "#8BA2C1", "panel": "#152438", "raise": "#1B2B40", "line": "#283E5C", "page": "#101B2A", "deep": "#123B32", "gold": "#E8CF9F"},
    paper: {"bg": "#FAF8F2", "alt": "#F4F2EA", "line-2": "#EBE6D5", "line": "#DDD8C7", "ink": "#4B6358", "muted": "#758A80", "lime": "#D1E894", "lime-2": "#BDD876"},
  } } },
  plugins: [],
};

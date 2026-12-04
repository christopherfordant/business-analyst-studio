/**
 * Tailwind 3.4.17 compiles utilities only (src/tailwind.css). Base and preflight stay in the frozen
 * build src/index.css, so existing pages render exactly as before; new utility classes now work.
 */
export default {
  content: ["./index.html", "./atelier/index.html", "./src/**/*.{js,jsx}"],
  corePlugins: { preflight: false },
  theme: { extend: {} },
  plugins: [],
};

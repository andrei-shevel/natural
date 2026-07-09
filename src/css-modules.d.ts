// Ambient declarations for SCSS / CSS modules. Bundlers (Vite) generate the
// real exports at build time; this just satisfies tsc.

declare module '*.module.scss' {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}

declare module '*.module.css' {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}

// Side-effect imports of plain (non-module) stylesheets, e.g. the token
// entry point loaded by .storybook/preview.ts. Must come after the
// *.module.scss declarations — TS prefers the more specific pattern.
declare module '*.scss';
declare module '*.css';

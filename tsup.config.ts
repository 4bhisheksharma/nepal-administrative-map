import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    core: 'src/core.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  // Sourcemaps stay local for debugging; excluded from the npm tarball via "files".
  sourcemap: true,
  clean: true,
  minify: false,
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  treeshake: true,
  // Both entry points must use the same region objects as Map keys.
  splitting: true,
  target: 'es2020',
});

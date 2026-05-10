import angular from '@analogjs/vite-plugin-angular';
import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  root: __dirname,
  plugins: [
    angular({
      tsconfig: './tsconfig.json',
      inlineStylesExtension: 'css',
    }),
    federation({
      name: 'remote_app',
      filename: 'remoteEntry.js',
      exposes: {
        './routes': './src/app/routes.ts',
      },
      /**
       * BUG DEMONSTRATION:
       *
       * Scenario A (shared: {} or shared omitted):
       *   The remote bundles its own @angular/core. When the host loads the
       *   remote's component, two separate @angular/core instances exist.
       *   The host's injector and the remote's inject() use different
       *   injection contexts → NG0203 crash.
       *
       * Scenario B (shared with Angular packages):
       *   The plugin wraps Angular imports with async __loadShare__ calls
       *   (top-level await). In small apps this resolves before rendering,
       *   but in large apps with deep module graphs, the async boundary
       *   can break Angular's synchronous rendering context.
       *
       * Toggle between scenarios by commenting/uncommenting the shared config:
       */

      // --- Scenario A: No shared Angular → NG0203 (CRASHES) ---
      shared: {},

      // --- Scenario B: Shared Angular with async wrapping (uncomment to test) ---
      // shared: {
      //   '@angular/core': { singleton: true, requiredVersion: '21.2.11' },
      //   '@angular/common': { singleton: true, requiredVersion: '21.2.11' },
      //   '@angular/router': { singleton: true, requiredVersion: '21.2.11' },
      //   '@angular/platform-browser': { singleton: true, requiredVersion: '21.2.11' },
      // },

      dts: false,
    }),
  ],
  build: {
    target: 'es2022',
    outDir: 'dist',
  },
  server: {
    port: 4174,
    strictPort: true,
  },
});

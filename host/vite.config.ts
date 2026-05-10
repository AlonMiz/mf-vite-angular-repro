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
      name: 'host_app',
      filename: 'remoteEntry.js',
      remotes: {
        remote_app: {
          type: 'module',
          name: 'remote_app',
          entry: 'http://localhost:4174/remoteEntry.js',
          entryGlobalName: 'remote_app',
          shareScope: 'default',
        },
      },
      /**
       * BUG: Adding @angular/core (or any Angular package) to shared deps
       * causes the federation plugin to wrap it in an async module using
       * __loadShare__ with top-level await. This breaks Angular's synchronous
       * rendering context.
       *
       * Comment out the shared config below to see the app work correctly.
       */
      shared: {
        '@angular/core': { singleton: true, requiredVersion: '21.2.11' },
        '@angular/common': { singleton: true, requiredVersion: '21.2.11' },
        '@angular/router': { singleton: true, requiredVersion: '21.2.11' },
        '@angular/platform-browser': { singleton: true, requiredVersion: '21.2.11' },
      },
      shareStrategy: 'loaded-first',
      dts: false,
    }),
  ],
  build: {
    target: 'es2022',
    outDir: 'dist',
  },
  server: {
    port: 4173,
    strictPort: true,
    open: true,
  },
});

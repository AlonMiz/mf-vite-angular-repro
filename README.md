# @module-federation/vite: Angular shared deps wrapped in async modules break synchronous rendering

## Environment

| Package                         | Version       |
| ------------------------------- | ------------- |
| `@module-federation/vite`       | 1.14.5        |
| `@angular/core`                 | 21.2.11       |
| `@analogjs/vite-plugin-angular` | 2.3.1         |
| `vite`                          | 7.3.1         |
| `typescript`                    | 5.9.2         |
| Node.js                         | 22.x          |
| OS                              | macOS Sequoia |

## Reproduction

**Minimal repro repo**: https://github.com/AlonMiz/mf-vite-angular-repro

```bash
git clone https://github.com/AlonMiz/mf-vite-angular-repro.git
cd mf-vite-angular-repro
npm install
npm run build
```

After building, inspect the generated output:

```bash
# The host's index chunk imports Angular through an async __loadShare__ wrapper:
cat host/dist/assets/index-*.js | head -1
# → imports from "__mfe_internal__host_app__loadShare___mf_0_angular_mf_1_core__loadShare__"

# The wrapper uses top-level await:
cat host/dist/assets/__mfe_internal__host_app__loadShare___mf_0_angular_mf_1_core__loadShare__*.js
# → contains: const e = await initPromise.then(...)
```

To see the runtime crash (with mismatched shared config):

```bash
# Edit remote/vite.config.ts: change `shared: { ... }` to `shared: {}`
npm run build
npm run preview
# Open http://localhost:4173/remote → NG0203 in console
```

## Description

When Angular packages (`@angular/core`, `@angular/common`, etc.) are listed in the `shared` configuration, `@module-federation/vite` transforms every import like:

```typescript
import {Component} from '@angular/core';
```

Into an async wrapper module (`__loadShare__`):

```javascript
// __mfe_internal__host_app__loadShare___mf_0_angular_mf_1_core__loadShare__.js
const e = await initPromise.then(_ => _.loadShare('@angular/core', {
  version: '21.2.11',
  scope: 'default',
  shareConfig: { singleton: true, requiredVersion: '21.2.11' }
}));
const { Component, ... } = e;
export { Component, ... };
```

This `await` makes `@angular/core` an **async ES module** (top-level await). Angular's rendering pipeline is fundamentally synchronous — it relies on module-level state (`instructionState.lFrame.lView`) being set and read within the same synchronous execution context.

### What breaks in large applications

In a large Angular application with deep module dependency graphs:

1. `executeTemplate()` sets `instructionState.lFrame.lView = lView` (synchronous)
2. Calls `templateFn(rf, ctx)` — the template function imports from `@angular/core`
3. The async module boundary from `__loadShare__` can cause a microtask yield
4. `instructionState.lFrame.lView` gets cleared across the async boundary
5. `ɵɵprojection()` → `getLView()` → `null` → `null[15]` → crash:

```
TypeError: Cannot read properties of null (reading '15')
    at ɵɵprojection (core.js)
```

### What breaks with mismatched shared config

If the host has Angular in `shared` but the remote does not (or vice versa), the remote bundles its own `@angular/core`. Two separate instances exist at runtime, each with its own `instructionState` and `InjectionToken` identities:

```
ERROR NG0203: inject() must be called from an injection context
    at inject (routes-Kc23pmTI.js)        ← remote's @angular/core
    at Da.hydrate (core-AVbxNcAJ.js)       ← host's @angular/core
```

## Expected Behavior

Angular packages declared as `shared: { singleton: true }` should be resolved **synchronously** and shared as a single instance across host and all remotes. The `eager: true` option should prevent async wrapping entirely.

## Actual Behavior

1. **All shared deps are wrapped in async modules** — the `__loadShare__` wrapper always uses `await`, regardless of `eager: true` or `singleton: true`
2. **No warning on mismatched shared config** — when host and remote have different shared configs, duplicate Angular instances are silently created
3. **Both host AND remote bundle full copies of Angular** — even with `singleton: true`, both `host/dist/assets/core-AVbxNcAJ.js` (303KB) and `remote/dist/assets/core-AVbxNcAJ.js` (303KB) exist as fallback copies

## Build output evidence

After `npm run build`, both host and remote contain full Angular bundles:

```
host/dist/assets/core-AVbxNcAJ.js     303.39 KB  ← host's fallback copy
remote/dist/assets/core-AVbxNcAJ.js   303.39 KB  ← remote's fallback copy
```

And async wrapper modules:

```
host/dist/assets/__mfe_internal__host_app__loadShare___mf_0_angular_mf_1_core__loadShare__.js    12.69 KB
remote/dist/assets/__mfe_internal__remote_app__loadShare___mf_0_angular_mf_1_core__loadShare__.js  12.70 KB
```

## Suggested Fixes

1. **Support synchronous shared dep resolution for the host**: The host already has Angular bundled — there's no need for async resolution. Use `loadShareSync` or resolve eagerly when `eager: true` is set.

2. **Respect `eager: true`**: When a shared dep is marked `eager: true`, inline it synchronously instead of wrapping with `__loadShare__`.

3. **Enforce shared dep consistency**: When the host declares `@angular/core` as shared with `singleton: true`, warn or error if a remote doesn't also declare it.

4. **Provide a `sync: true` shared option**: Allow users to opt specific shared deps into synchronous resolution, bypassing the `await` wrapper entirely. This is critical for frameworks like Angular that rely on synchronous module-level state.

5. **Don't bundle fallback copies for `singleton: true` deps**: If a dep is `singleton: true`, the remote should not bundle a fallback copy — it should always resolve from the host.

## Files

| File                                      | Purpose                                                 |
| ----------------------------------------- | ------------------------------------------------------- |
| `host/vite.config.ts`                     | Federation host config with Angular in shared deps      |
| `remote/vite.config.ts`                   | Federation remote config — toggle shared to see crash   |
| `host/src/app/layout.component.ts`        | Host component with `<ng-content>` (content projection) |
| `remote/src/app/remote-page.component.ts` | Remote component with `<ng-content>`                    |
| `remote/src/app/routes.ts`                | Exposed routes module loaded by host via federation     |

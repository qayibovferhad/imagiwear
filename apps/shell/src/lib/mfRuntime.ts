// Initialises Module Federation sharing exactly once, on the client.
//
// Why we write directly to globalThis.__mf_module_cache__.share:
//   The Vite remotes are built with `@module-federation/vite`, whose emitted
//   `loadShare` wrappers do NOT call into `@module-federation/enhanced/runtime`.
//   Each wrapper reads `globalThis.__mf_module_cache__.share[name]` and falls
//   back to its own bundled copy if that slot is `undefined`. The two MF
//   ecosystems use different global registries, so calling `init({ shared })`
//   alone leaves every remote loading its own React / zustand / store →
//   "useRef of null" and "older React rendered" errors.
//
//   Pre-populating the cache before any remote loads makes every wrapper find
//   the shell's instances directly. We still call `init()` so `loadRemote()`
//   can fetch the actual `remoteEntry.js`.
//
// This file is always called from inside `ssr:false` dynamic factories, so it
// only ever runs in the browser. No Node.js APIs are used.

type ShareCache = { share: Record<string, unknown>; remote: Record<string, unknown> };

declare global {
  // eslint-disable-next-line no-var
  var __mf_module_cache__: ShareCache | undefined;
}

let initPromise: Promise<void> | null = null;

export function ensureMfRuntime(): Promise<void> {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const [
      reactMod,
      reactDomMod,
      reactDomClientMod,
      jsxRuntimeMod,
      zustandMod,
      storeMod,
      { init },
    ] = await Promise.all([
      import('react'),
      import('react-dom'),
      import('react-dom/client'),
      import('react/jsx-runtime'),
      import('zustand'),
      import('@imagiwear/store'),
      import('@module-federation/enhanced/runtime'),
    ]);

    // Pre-populate the Vite-federation share cache. Keys must match the
    // `shared:` entries declared in each remote's vite.config.ts.
    //
    // Why `.default ?? mod` for react packages: webpack's dynamic-import
    // namespace for React's CJS build exposes synthesised named exports for
    // "public" keys (useRef, useState, ...) but filters non-typical names like
    // __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED. The Vite remote
    // wrappers destructure that symbol directly from the cached module → if
    // we pass the namespace, react-dom crashes with
    // "Cannot read properties of undefined (reading 'ReactCurrentBatchConfig')".
    // The namespace's `.default` is the raw CJS module.exports — it has every
    // export as an own enumerable property, which is what the wrappers need.
    // We do NOT unwrap zustand / @imagiwear/store: their default exports are
    // single functions (not the full module), and the remote wrappers expect
    // named exports like `createStore`, `useStore`, `useGarmentStore`.
    const unwrap = <T,>(mod: T): T => {
      const d = (mod as { default?: unknown }).default;
      return (d ?? mod) as T;
    };

    const cache: ShareCache = (globalThis.__mf_module_cache__ ??= {
      share: {},
      remote: {},
    });
    cache.share.react ??= unwrap(reactMod);
    cache.share['react-dom'] ??= unwrap(reactDomMod);
    cache.share['react-dom/client'] ??= unwrap(reactDomClientMod);
    cache.share['react/jsx-runtime'] ??= unwrap(jsxRuntimeMod);
    cache.share.zustand ??= zustandMod;
    cache.share['@imagiwear/store'] ??= storeMod;

    // Still init the enhanced runtime so loadRemote() can fetch remoteEntry.js.
    init({
      name: 'shell',
      remotes: [],
      shared: {} as never,
    });
  })();

  return initPromise;
}

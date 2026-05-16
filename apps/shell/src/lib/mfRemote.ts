import { ensureMfRuntime } from '@shell/lib/mfRuntime';

type LoadOptions = {
  /** Name declared in the remote's federation({ name }) config. */
  name: string;
  /** Absolute URL of remoteEntry.js. */
  entry: string;
  /** Exposed module path, e.g. "aiStudio/AIStudio". */
  expose: string;
};

/**
 * Lazily fetch a Module Federation remote component and return it in the
 * { default } shape Next's `dynamic()` expects.
 *
 * Boots the shared-scope runtime first (ensureMfRuntime), then registers and
 * loads the remote via @module-federation/enhanced. The remote bundles' own
 * loadShare wrappers will read the shared modules out of
 * globalThis.__mf_module_cache__ — see mfRuntime.ts for why.
 */
export async function loadRemoteDefault<T>(
  opts: LoadOptions,
): Promise<{ default: T }> {
  await ensureMfRuntime();

  const { registerRemotes, loadRemote } = await import(
    '@module-federation/enhanced/runtime'
  );

  registerRemotes(
    [{ name: opts.name, entry: opts.entry, type: 'module' }],
    { force: false },
  );

  const mod = await loadRemote<{ default?: T } | T>(opts.expose);
  if (!mod) throw new Error(`Remote ${opts.expose} returned null`);

  const def = (mod as { default?: T }).default ?? (mod as T);
  return { default: def };
}

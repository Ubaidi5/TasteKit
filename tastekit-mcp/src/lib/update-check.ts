// "A newer TasteKit is out" notice for local installs (npx / a clone).
// One request to the public npm registry at start-up, sending nothing about the user or their brief.
// Never blocks: tools answer at once, and the notice rides on the first answer after the check lands.
// Off when hosted (that is always the newest), in CI, or with TASTEKIT_NO_UPDATE_CHECK=1.

const REGISTRY = "https://registry.npmjs.org/tastekit-mcp/latest";

/** true if version a is newer than b (plain x.y.z; a pre-release is never "newer"). */
export function isNewer(a: string, b: string): boolean {
  const parse = (v: string) => (/^\d+\.\d+\.\d+$/.test(v) ? v.split(".").map(Number) : null);
  const x = parse(a), y = parse(b);
  if (!x || !y) return false;
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
}

export function updateMessage(latest: string, current: string): string {
  return `> **TasteKit ${latest} is available** (this is ${current}). To update, set the MCP command to \`npx -y tastekit-mcp@latest\` and restart the client, or use the hosted server. Tell the user once.`;
}

export function updateCheckDisabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(env.TASTEKIT_NO_UPDATE_CHECK || env.VERCEL || env.CI);
}

let pending: string | null = null;
let started = false;

/** Start the check once per process. `fetchLatest` is injectable for tests. */
export function startUpdateCheck(current: string, fetchLatest: () => Promise<string | undefined> = defaultFetch): Promise<void> {
  if (started || updateCheckDisabled()) return Promise.resolve();
  started = true;
  return fetchLatest()
    .then((latest) => {
      if (latest && isNewer(latest, current)) {
        pending = updateMessage(latest, current);
        console.error(`TasteKit ${latest} is available (running ${current}): use npx -y tastekit-mcp@latest`);
      }
    })
    .catch(() => { /* offline or slow registry: say nothing */ });
}

/** The notice, once; null afterwards and when there is nothing to say. */
export function takeUpdateNotice(): string | null {
  const n = pending;
  pending = null;
  return n;
}

async function defaultFetch(): Promise<string | undefined> {
  const r = await fetch(REGISTRY, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(2500) });
  if (!r.ok) return undefined;
  return ((await r.json()) as { version?: string }).version;
}

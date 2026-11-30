// The only place that knows where the Express backend lives. It is called from the browser
// only: the server that pre-renders pages cannot reach a backend running on localhost.
const DEFAULT_API_URL = "http://localhost:5000";
const TIMEOUT_MS = 5000;

export const API_BASE_URL = String(import.meta.env["VITE_API_URL"] || DEFAULT_API_URL).replace(
  /\/+$/,
  "",
);

async function request(path: string): Promise<unknown> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Backend answered ${res.status} for ${path}`);
  return res.json();
}

/** Takes the list out of the backend's `{ success, data, meta }` wrapper. */
export function unwrapList(body: unknown, path = "response"): unknown[] {
  if (typeof body !== "object" || body === null) throw new Error(`Unexpected ${path}`);
  const wrapper = body as Record<string, unknown>;
  const data = wrapper["data"];
  if (wrapper["success"] !== true || !Array.isArray(data)) {
    throw new Error(`Backend reported a failure for ${path}`);
  }
  return data;
}

export async function apiGetList(path: string): Promise<unknown[]> {
  return unwrapList(await request(path), path);
}

/** Resolves when the health check answers with a success status; throws otherwise. */
export async function apiHealth(): Promise<true> {
  await request("/api/health");
  return true;
}

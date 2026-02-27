// services/api.js
// ─────────────────────────────────────────────────────────────
// Native fetch wrapper — zero dependency, same DX as axios
//
// WHY fetch over axios for Next.js?
//  ✅ Built-in to Node 18+ and browser — no bundle weight
//  ✅ Next.js 15 extends fetch with caching (revalidate, tags)
//  ✅ Works identically on server and client
//  ✅ Axios adds ~14KB gzip for no benefit here
// ─────────────────────────────────────────────────────────────

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://server.bhumiindustrial.com/api";

// Typed error so callers can handle HTTP errors separately
export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status; // HTTP status code
    this.data = data; // parsed response body
  }
}

async function request(method, endpoint, body = null, options = {}) {
  const url = `${BASE_URL}${endpoint}`;

  const config = {
    method,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...options.headers,
    },
    // next: { revalidate: 60 }  ← add here for ISR on GET calls
    ...options,
  };

  if (body && method !== "GET") {
    config.body = JSON.stringify(body);
  }

  const res = await fetch(url, config);

  // Always try to parse JSON — server may return errors as JSON too
  let json;
  try {
    json = await res.json();
  } catch {
    json = { message: `HTTP ${res.status}` };
  }

  if (!res.ok) {
    throw new ApiError(
      json?.message || `Request failed with status ${res.status}`,
      res.status,
      json,
    );
  }

  return json;
}

const api = {
  get: (endpoint, options) => request("GET", endpoint, null, options),
  post: (endpoint, body, options) => request("POST", endpoint, body, options),
  put: (endpoint, body, options) => request("PUT", endpoint, body, options),
  patch: (endpoint, body, options) => request("PATCH", endpoint, body, options),
  delete: (endpoint, options) => request("DELETE", endpoint, null, options),
};

export default api;

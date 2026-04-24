/**
 * Options used to configure the WAAS client.
 */
export interface WaasClientOptions {
  /** Base server URL, for example: https://waas.polareum.com */
  baseUrl: string;
  /** API key sent as X-API-Key on each request. */
  apiKey: string;
  /** Optional custom fetch implementation. */
  fetcher?: typeof fetch;
  /** Optional additional headers to include on each request. */
  defaultHeaders?: Record<string, string>;
}

/** Per-request overrides. */
export interface WaasRequestOptions {
  /** API key override for a single request. */
  apiKey?: string;
  /** Additional request headers. */
  headers?: Record<string, string>;
}

/** Internal HTTP request shape. */
export interface HttpRequestConfig {
  path: string;
  method: string;
  query?: Record<string, unknown>;
  body?: unknown;
}

/** Represents an error returned from WAAS API. */
export class WaasHttpError extends Error {
  public readonly statusCode: number;
  public readonly responseBody: unknown;
  public constructor(statusCode: number, responseBody: unknown) {
    super(`WAAS request failed with status ${statusCode}`);
    this.name = "WaasHttpError";
    this.statusCode = statusCode;
    this.responseBody = responseBody;
  }
}

function appendQuery(url: URL, query?: Record<string, unknown>): void {
  if (!query) return;
  for (const [key, rawValue] of Object.entries(query)) {
    if (typeof rawValue === "undefined" || rawValue === null) continue;
    if (Array.isArray(rawValue)) {
      for (const item of rawValue) {
        if (typeof item === "undefined" || item === null) continue;
        url.searchParams.append(key, String(item));
      }
      continue;
    }
    url.searchParams.append(key, String(rawValue));
  }
}

async function parseResponse(response: Response): Promise<unknown> {
  if (response.status === 204) return undefined;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json") || contentType.includes("text/json")) return response.json();
  const text = await response.text();
  return text.length > 0 ? text : undefined;
}

/** Shared HTTP transport used by all API groups. */
export class BaseHttpClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly fetcher: typeof fetch;
  private readonly defaultHeaders: Record<string, string>;
  public constructor(options: WaasClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, "");
    this.apiKey = options.apiKey;
    this.fetcher = options.fetcher ?? fetch;
    this.defaultHeaders = options.defaultHeaders ?? {};
  }
  public async request<T>(request: HttpRequestConfig, requestOptions?: WaasRequestOptions): Promise<T> {
    const url = new URL(`${this.baseUrl}${request.path}`);
    appendQuery(url, request.query);
    const headers: Record<string, string> = {
      ...this.defaultHeaders,
      ...(requestOptions?.headers ?? {}),
      "X-API-Key": requestOptions?.apiKey ?? this.apiKey,
    };
    const hasBody = typeof request.body !== "undefined";
    if (hasBody) headers["Content-Type"] = "application/json";
    const response = await this.fetcher(url.toString(), {
      method: request.method,
      headers,
      body: hasBody ? JSON.stringify(request.body) : undefined,
    });
    const payload = await parseResponse(response);
    if (!response.ok) throw new WaasHttpError(response.status, payload);
    return payload as T;
  }
}

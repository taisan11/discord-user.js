import type { Fingerprint } from '../types';
import { BASE_URL } from '../utils';
import { DiscordAPIError, extractErrorCode } from './Error';
import { buildHeaders, type ClientProperties } from './Headers';
import { RateLimiter } from './RateLimiter';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type QueryMap = Record<string, unknown>;

export interface RestClientOptions {
  token?: string;
  fingerprint?: Fingerprint;
  superProperties?: Partial<ClientProperties>;
  baseURL?: string;
  userAgent?: string;
}

export class RestClient {
  public readonly rateLimiter = new RateLimiter();
  private static readonly REQUEST_TIMEOUT = 30_000;
  private static readonly MAX_202_RETRIES = 3;

  private token?: string;
  private fingerprint?: Fingerprint;
  private superProperties?: Partial<ClientProperties>;
  private baseURL: string;
  private userAgent?: string;

  constructor(options: RestClientOptions = {}) {
    this.token = options.token;
    this.fingerprint = options.fingerprint;
    this.superProperties = options.superProperties;
    this.baseURL = options.baseURL ?? BASE_URL;
    this.userAgent = options.userAgent;
  }

  setToken(token: string): void {
    this.token = token;
  }

  setFingerprint(fingerprint: Fingerprint): void {
    this.fingerprint = fingerprint;
  }

  setUserAgent(ua: string): void {
    this.userAgent = ua;
  }

  getToken(): string | undefined {
    return this.token;
  }

  get hasToken(): boolean {
    return !!this.token;
  }

  async request<T>(
    method: HttpMethod,
    path: string,
    options: {
      body?: unknown;
      query?: QueryMap;
      reason?: string;
      isFormData?: boolean;
      auth?: boolean;
    } = {},
    retryCount = 0,
  ): Promise<T> {
    const url = new URL(`${this.baseURL}${path}`);

    if (options.query) {
      for (const [key, value] of Object.entries(options.query)) {
        if (value !== undefined && value !== null) {
          url.searchParams.set(key, String(value));
        }
      }
    }

    const route = `${method}:${path}`;
    await this.rateLimiter.waitIfNeeded(route);

    const headers = buildHeaders({
      token: options.auth !== false ? this.token : undefined,
      fingerprint: this.fingerprint,
      superProperties: this.superProperties,
      reason: options.reason,
      isFormData: options.isFormData,
      userAgent: this.userAgent,
    });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), RestClient.REQUEST_TIMEOUT);

    const fetchOptions: RequestInit = {
      method,
      headers,
      signal: controller.signal,
    };

    if (options.body && method !== 'GET' && method !== 'DELETE') {
      if (options.isFormData) {
        fetchOptions.body = options.body as never;
      } else {
        fetchOptions.body = JSON.stringify(options.body);
      }
    }

    let response: Response;

    try {
      response = await fetch(url.toString(), fetchOptions);
    } catch (error) {
      clearTimeout(timeoutId);
      if ((error as Error).name === 'AbortError') {
        throw new Error('Request timed out');
      }
      throw new Error(`Network error: ${(error as Error).message}`);
    }
    clearTimeout(timeoutId);

    const body =
      response.status !== 204 && response.status !== 205
        ? await response.json().catch(() => null)
        : null;

    this.rateLimiter.handleResponse(route, response.headers, response.status, body);

    if (response.status === 204 || response.status === 205) {
      return undefined as T;
    }

    if (response.status === 202) {
      if (retryCount >= RestClient.MAX_202_RETRIES) {
        throw new DiscordAPIError(202, 202, path, method, body);
      }
      const retryAfter =
        body && typeof body === 'object' && 'retry_after' in body
          ? (body as { retry_after: number }).retry_after * 1000
          : 500;
      await new Promise((r) => setTimeout(r, retryAfter));
      return this.request<T>(method, path, options, retryCount + 1);
    }

    if (!response.ok) {
      const code = extractErrorCode(body);
      throw new DiscordAPIError(code ?? response.status, response.status, path, method, body);
    }

    return body as T;
  }

  async get<T>(
    path: string,
    options?: {
      query?: QueryMap;
      auth?: boolean;
    },
  ): Promise<T> {
    return this.request<T>('GET', path, options);
  }

  async post<T>(
    path: string,
    options?: {
      body?: unknown;
      query?: QueryMap;
      reason?: string;
      auth?: boolean;
    },
  ): Promise<T> {
    return this.request<T>('POST', path, options);
  }

  async put<T>(
    path: string,
    options?: { body?: unknown; reason?: string; auth?: boolean },
  ): Promise<T> {
    return this.request<T>('PUT', path, options);
  }

  async patch<T>(
    path: string,
    options?: { body?: unknown; reason?: string; auth?: boolean },
  ): Promise<T> {
    return this.request<T>('PATCH', path, options);
  }

  async delete<T = void>(
    path: string,
    options?: { body?: unknown; reason?: string; auth?: boolean },
  ): Promise<T> {
    return this.request<T>('DELETE', path, options);
  }
}

export class DiscordAPIError extends Error {
  constructor(
    public readonly code: number,
    public readonly status: number,
    public readonly url: string,
    public readonly method: string,
    body: unknown,
  ) {
    super(`Discord API error ${code} (${status}) on ${method} ${url}: ${JSON.stringify(body)}`);
    this.name = 'DiscordAPIError';
  }

  get isRateLimited(): boolean {
    return this.status === 429;
  }

  get isForbidden(): boolean {
    return this.status === 403;
  }

  get isUnauthorized(): boolean {
    return this.status === 401;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }

  get isUnavailableResource(): boolean {
    return this.status === 202;
  }

  static isCloudflareBan(status: number, body: unknown): boolean {
    return (
      status === 403 &&
      body !== null &&
      typeof body === 'object' &&
      'cf_ray' in (body as Record<string, unknown>)
    );
  }
}

export function extractErrorCode(body: unknown): number | null {
  if (body && typeof body === 'object' && 'code' in body) {
    return (body as { code: number }).code;
  }
  return null;
}

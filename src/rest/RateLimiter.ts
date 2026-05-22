interface RouteBucket {
  remaining: number;
  reset: number;
  limit: number;
}

export class RateLimiter {
  private global = false;
  private globalReset = 0;
  private buckets = new Map<string, RouteBucket>();
  private minInterval = 0;
  private cleanupCounter = 0;

  get hasGlobal(): boolean {
    return this.global;
  }

  get globalResetAt(): number {
    return this.globalReset;
  }

  setMinInterval(ms: number): void {
    this.minInterval = ms;
  }

  async waitIfNeeded(route: string): Promise<void> {
    const now = Date.now();

    if (this.global && this.globalReset > now) {
      const wait = this.globalReset - now;
      await this.delay(wait);
    } else if (this.global) {
      this.global = false;
    }

    const bucket = this.buckets.get(route);

    if (bucket && bucket.remaining <= 0 && bucket.reset > now) {
      const wait = bucket.reset - now;
      await this.delay(wait);
    }

    if (this.minInterval > 0) {
      await this.delay(this.minInterval);
    }
  }

  handleResponse(route: string, headers: Headers, status: number, body?: unknown): void {
    const resetAfter = headers.get('x-ratelimit-reset-after');

    if (headers.has('x-ratelimit-global')) {
      this.global = true;
      if (resetAfter) {
        this.globalReset = Date.now() + Number(resetAfter) * 1000;
      } else {
        this.globalReset = Date.now() + Number(headers.get('retry-after')!) * 1000;
      }

      return;
    }

    const remaining = headers.get('x-ratelimit-remaining');
    const reset = headers.get('x-ratelimit-reset');
    const limit = headers.get('x-ratelimit-limit');
    const bucket = headers.get('x-ratelimit-bucket');

    if (remaining !== null && reset !== null) {
      const routeBucket = this.buckets.get(route) ?? {
        remaining: Infinity,
        reset: 0,
        limit: Infinity,
      };

      routeBucket.remaining = Number(remaining);
      routeBucket.reset = Math.round(Number(reset) * 1000);
      routeBucket.limit = limit ? Number(limit) : Infinity;

      if (resetAfter) {
        routeBucket.reset = Date.now() + Number(resetAfter) * 1000;
      }

      if (bucket) {
        this.buckets.set(bucket, routeBucket);
      }

      this.buckets.set(route, routeBucket);
    }

    if (status === 429) {
      const retryAfter = Number(
        body && typeof body === 'object' && 'retry_after' in body
          ? (body as { retry_after: number }).retry_after
          : (headers.get('retry-after') ?? 1),
      );

      if (this.global || headers.has('x-ratelimit-global')) {
        this.globalReset = Date.now() + retryAfter * 1000;
      }
    }

    this.cleanupCounter++;
    if (this.cleanupCounter % 100 === 0) {
      this.cleanupStaleBuckets();
    }
  }

  private cleanupStaleBuckets(): void {
    const now = Date.now();
    for (const [key, bucket] of this.buckets) {
      if (bucket.reset + 60000 < now) {
        this.buckets.delete(key);
      }
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

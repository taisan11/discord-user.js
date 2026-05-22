export interface ReconnectOptions {
  maxAttempts: number;
  baseDelay: number;
  maxDelay: number;
}

export class ReconnectStrategy {
  private attempt = 0;
  private options: ReconnectOptions;

  constructor(options?: Partial<ReconnectOptions>) {
    this.options = {
      maxAttempts: options?.maxAttempts ?? 10,
      baseDelay: options?.baseDelay ?? 1000,
      maxDelay: options?.maxDelay ?? 30000,
    };
  }

  get currentAttempt(): number {
    return this.attempt;
  }

  get maxAttempts(): number {
    return this.options.maxAttempts;
  }

  get delay(): number {
    const exponential = this.options.baseDelay * 2 ** this.attempt;
    const jitter = Math.random() * 1000;

    return Math.min(exponential + jitter, this.options.maxDelay);
  }

  canRetry(): boolean {
    return this.attempt < this.options.maxAttempts;
  }

  increment(): void {
    this.attempt++;
  }

  reset(): void {
    this.attempt = 0;
  }
}

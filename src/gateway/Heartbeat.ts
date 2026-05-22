export class Heartbeater {
  private interval: ReturnType<typeof setInterval> | null = null;
  private lastBeat = 0;
  private ackLatency = -1;
  private nonce = 0;
  private pendingAcks = new Map<number, number>();
  sequence: number | null = null;

  constructor(private readonly send: (data: unknown) => void) {}

  setSequence(seq: number | null): void {
    this.sequence = seq;
  }

  start(intervalMs: number): void {
    this.stop();
    this.lastBeat = Date.now();

    this.interval = setInterval(() => {
      this.beat();
    }, intervalMs);
  }

  beat(): void {
    const nonce = this.nonce + 1;
    if (nonce > Number.MAX_SAFE_INTEGER) this.nonce = 0;
    else this.nonce = nonce;
    const now = Date.now();
    this.lastBeat = now;
    this.pendingAcks.set(nonce, now);
    this.send({ op: 1, d: this.sequence ?? null });
    this.cleanupStaleAcks();
  }

  private cleanupStaleAcks(): void {
    const now = Date.now();
    for (const [n, sent] of this.pendingAcks) {
      if (now - sent > 30000) {
        this.pendingAcks.delete(n);
      }
    }
  }

  ack(d: unknown): void {
    if (typeof d === 'number' && this.pendingAcks.has(d)) {
      const sent = this.pendingAcks.get(d)!;
      this.ackLatency = Date.now() - sent;
      this.pendingAcks.delete(d);
    }
  }

  get latency(): number {
    return this.ackLatency >= 0 ? this.ackLatency : Date.now() - this.lastBeat;
  }

  get lastAckLatency(): number {
    return this.ackLatency;
  }

  get isRunning(): boolean {
    return this.interval !== null;
  }

  stop(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import type { KVStorage } from './Storage';

export class FileStorage implements KVStorage {
  private store: Record<string, string> = {};
  private dirty = false;

  constructor(private readonly filePath: string) {
    this.load();
  }

  get(key: string): string | null {
    return this.store[key] ?? null;
  }

  set(key: string, value: string): void {
    this.store[key] = value;
    this.dirty = true;
    this.scheduleFlush();
  }

  remove(key: string): void {
    delete this.store[key];
    this.dirty = true;
    this.scheduleFlush();
  }

  private load(): void {
    if (!existsSync(this.filePath)) {
      this.store = {};
      return;
    }

    try {
      const raw = readFileSync(this.filePath, 'utf-8');
      this.store = JSON.parse(raw) as Record<string, string>;
    } catch {
      this.store = {};
    }
  }

  private flushTimer: ReturnType<typeof setTimeout> | null = null;

  private scheduleFlush(): void {
    if (this.flushTimer) return;
    this.flushTimer = setTimeout(() => {
      this.flushTimer = null;
      this.flush();
    }, 200);
  }

  private flush(): void {
    if (!this.dirty) return;
    this.dirty = false;

    const dir = dirname(this.filePath);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }

    writeFileSync(this.filePath, JSON.stringify(this.store, null, 2), 'utf-8');
  }
}

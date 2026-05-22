import { MemoryStorage } from '../storage/MemoryStorage';
import type { KVStorage } from '../storage/Storage';

const STORAGE_KEY = 'discord_token';

export class TokenStore {
  private token: string | null = null;

  constructor(storage?: KVStorage, token?: string) {
    this.storage = storage ?? new MemoryStorage();
    if (token) {
      this.token = token;
    } else {
      this.token = this.load();
    }
  }

  private storage: KVStorage;

  get current(): string | null {
    return this.token;
  }

  set(token: string): void {
    this.token = token;
    this.save(token);
  }

  clear(): void {
    this.token = null;
    this.storage.remove(STORAGE_KEY);
  }

  private load(): string | null {
    const value = this.storage.get(STORAGE_KEY);
    return value instanceof Promise ? null : value;
  }

  private save(token: string): void {
    this.storage.set(STORAGE_KEY, token);
  }
}

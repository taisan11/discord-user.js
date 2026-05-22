import { MemoryStorage } from '../storage/MemoryStorage';
import type { KVStorage } from '../storage/Storage';
import type { Fingerprint } from '../types';

const STORAGE_KEY = 'discord_fingerprint';

export class FingerprintManager {
  private fingerprint: Fingerprint | null = null;

  constructor(storage?: KVStorage) {
    this.storage = storage ?? new MemoryStorage();
    this.fingerprint = this.load();
  }

  private storage: KVStorage;

  get current(): Fingerprint | null {
    return this.fingerprint;
  }

  set(fp: Fingerprint): void {
    this.fingerprint = fp;
    this.save(fp);
  }

  clear(): void {
    this.fingerprint = null;
    this.storage.remove(STORAGE_KEY);
  }

  private load(): Fingerprint | null {
    const stored = this.storage.get(STORAGE_KEY);

    if (stored) {
      return stored as Fingerprint;
    }

    return null;
  }

  private save(fp: Fingerprint): void {
    this.storage.set(STORAGE_KEY, fp);
  }
}

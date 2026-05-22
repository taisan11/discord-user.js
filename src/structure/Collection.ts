export class Collection<K, V> extends Map<K, V> {
  find(fn: (value: V, key: K) => boolean): V | undefined {
    for (const [key, value] of this) {
      if (fn(value, key)) return value;
    }
    return undefined;
  }

  filter(fn: (value: V, key: K) => boolean): Collection<K, V> {
    const results = new Collection<K, V>();
    for (const [key, value] of this) {
      if (fn(value, key)) results.set(key, value);
    }
    return results;
  }

  map<T>(fn: (value: V, key: K) => T): T[] {
    const results: T[] = [];
    for (const [key, value] of this) {
      results.push(fn(value, key));
    }
    return results;
  }

  some(fn: (value: V, key: K) => boolean): boolean {
    for (const [key, value] of this) {
      if (fn(value, key)) return true;
    }
    return false;
  }

  every(fn: (value: V, key: K) => boolean): boolean {
    for (const [key, value] of this) {
      if (!fn(value, key)) return false;
    }
    return true;
  }

  first(): V | undefined {
    return this.values().next().value;
  }

  last(): V | undefined {
    let last: V | undefined;
    for (const value of this.values()) {
      last = value;
    }
    return last;
  }

  at(index: number): V | undefined {
    if (index < 0) index = this.size + index;
    if (index < 0 || index >= this.size) return undefined;
    let i = 0;
    for (const value of this.values()) {
      if (i === index) return value;
      i++;
    }
    return undefined;
  }

  keyAt(index: number): K | undefined {
    if (index < 0) index = this.size + index;
    if (index < 0 || index >= this.size) return undefined;
    let i = 0;
    for (const key of this.keys()) {
      if (i === index) return key;
      i++;
    }
    return undefined;
  }

  tap(fn: (collection: this) => void): this {
    fn(this);
    return this;
  }

  sweep(fn: (value: V, key: K) => boolean): number {
    let removed = 0;
    for (const [key, value] of this) {
      if (fn(value, key)) {
        this.delete(key);
        removed++;
      }
    }
    return removed;
  }

  toArray(): V[] {
    return [...this.values()];
  }

  toJSON(): Record<string, V> {
    const obj: Record<string, V> = {};
    for (const [key, value] of this) {
      obj[String(key)] = value;
    }
    return obj;
  }
}

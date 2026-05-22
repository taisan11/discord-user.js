type Listener<D = unknown> = (data: D) => void;

export class EventDispatcher<Events> {
  private listeners = new Map<string, Set<Listener>>();
  private onceListeners = new Map<string, Set<Listener>>();

  private static readonly DEFAULT_MAX_LISTENERS = 100;
  private maxListeners = EventDispatcher.DEFAULT_MAX_LISTENERS;

  setMaxListeners(n: number): void {
    this.maxListeners = n;
  }

  on<K extends keyof Events>(event: K, handler: Listener<Events[K]>): this {
    if (!this.listeners.has(event as string)) {
      this.listeners.set(event as string, new Set());
    }
    const handlers = this.listeners.get(event as string)!;
    if (handlers.size >= this.maxListeners) {
      console.warn(
        `Max listeners (${this.maxListeners}) reached for event "${event as string}". Possible memory leak.`,
      );
    }
    handlers.add(handler as Listener);
    return this;
  }

  once<K extends keyof Events>(event: K, handler: Listener<Events[K]>): this {
    if (!this.onceListeners.has(event as string)) {
      this.onceListeners.set(event as string, new Set());
    }
    this.onceListeners.get(event as string)!.add(handler as Listener);
    return this;
  }

  off<K extends keyof Events>(event: K, handler: Listener<Events[K]>): this {
    this.listeners.get(event as string)?.delete(handler as Listener);
    this.onceListeners.get(event as string)?.delete(handler as Listener);
    return this;
  }

  emit<K extends keyof Events>(event: K, data: Events[K]): void;
  emit(event: string, data: unknown): void;
  emit(event: string, data: unknown): void {
    this.listeners.get(event)?.forEach((handler) => {
      try {
        handler(data);
      } catch (error) {
        console.error(`Error in event handler for "${event}":`, error);
      }
    });

    const onceHandlers = this.onceListeners.get(event);
    if (onceHandlers) {
      const clone = new Set(onceHandlers);
      onceHandlers.clear();
      clone.forEach((handler) => {
        try {
          handler(data);
        } catch (error) {
          console.error(`Error in once handler for "${event}":`, error);
        }
      });
    }
  }

  removeAllListeners(event?: keyof Events): void {
    if (event) {
      this.listeners.delete(event as string);
      this.onceListeners.delete(event as string);
    } else {
      this.listeners.clear();
      this.onceListeners.clear();
    }
  }
}

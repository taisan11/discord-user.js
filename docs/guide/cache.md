---
outline: deep
---

# Cache Management

`discord-user.js` maintains several in-memory caches to store data received from the Gateway. These caches grow over time and can consume significant memory, especially for `messagesCache` and `usersCache`.

## Cached Data

| Cache | Type | Description |
|-------|------|-------------|
| `guildsCache` | `Collection<Snowflake, GatewayGuildCreateDispatchData>` | Guilds the user belongs to |
| `channelsCache` | `Collection<Snowflake, APIChannel>` | Channels across all guilds |
| `messagesCache` | `Collection<Snowflake, APIMessage>` | Messages from active sessions |
| `usersCache` | `Collection<Snowflake, APIUser>` | Users encountered (including message authors) |

## Automatic Cleanup

By default, all caches are automatically trimmed every **5 minutes** to keep memory usage under control. When a cache exceeds its maximum size, the oldest entries (by insertion order) are removed.

### Default Limits

| Cache | Max Size |
|-------|----------|
| `messagesCache` | 500 |
| `usersCache` | 1,000 |
| `guildsCache` | 1,000 |
| `channelsCache` | 2,000 |

### Customizing Limits

Pass `cacheOptions` when creating the `Client`:

```ts
const client = new Client({
  token: 'YOUR_TOKEN',
  cacheOptions: {
    maxMessages: 200,
    maxUsers: 500,
    maxGuilds: 500,
    maxChannels: 1000,
    cleanupInterval: 60_000, // check every 60 seconds
  },
});
```

### Dynamic Configuration

Update cache options at runtime:

```ts
client.resources.setCacheOptions({
  maxMessages: 1000,
  cleanupInterval: 300_000, // back to 5 min
});
```

### Manual Control

Start or stop the cleanup timer:

```ts
// Start with current options
client.resources.startCacheCleanup();

// Stop cleanup (caches will grow unbounded)
client.resources.stopCacheCleanup();
```

## Collection.sweep()

The underlying `Collection` class provides a `sweep()` method to remove entries matching a predicate:

```ts
// Remove all messages from before a certain timestamp
const removed = client.messagesCache.sweep((msg) => {
  return Date.parse(msg.timestamp) < Date.now() - 3_600_000;
});
// removed is the count of deleted entries
```

This can be used for custom cleanup logic outside the automatic interval.

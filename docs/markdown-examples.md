# Collection API

`Collection` は discord-user.js で使用される拡張 `Map` です。キャッシュの操作に便利なメソッドを提供します。

## 基本操作

```ts
const collection = new Collection<string, number>();

// Map と同じ操作
collection.set('a', 1);
collection.set('b', 2);
collection.get('a');   // 1
collection.has('b');   // true
collection.size;       // 2
collection.delete('a');
```

## ユーティリティメソッド

### find

条件に合う最初の要素を取得します:

```ts
const msg = client.messagesCache.find(m => m.channel_id === 'target-channel');
```

### filter

条件に合う要素を全て取得します:

```ts
const recent = client.messagesCache.filter(m => {
  return Date.parse(m.timestamp) > Date.now() - 3600000;
});
```

### map

全ての要素を変換します:

```ts
const names = client.usersCache.map(u => u.username);
```

### some / every

```ts
const hasAdmin = client.guildsCache.some(g => g.owner);
const allLarge = client.guildsCache.every(g => (g.member_count ?? 0) > 100);
```

### first / last

```ts
const firstMsg = client.messagesCache.first();
const lastUser = client.usersCache.last();
```

### at / keyAt

```ts
const third = client.channelsCache.at(2);
const firstKey = client.guildsCache.keyAt(0);
```

### sweep

条件に合う要素を削除します（削除した数を返します）:

```ts
const removed = client.messagesCache.sweep(msg => {
  return Date.parse(msg.timestamp) < Date.now() - 86400000;
});
console.log(`Removed ${removed} old messages`);
```

### toArray / toJSON

```ts
const arr = client.usersCache.toArray();
const json = client.channelsCache.toJSON();
```

## 使用例: キャッシュの活用

```ts
// キャッシュからユーザーを検索（API呼び出し不要）
const cachedUser = client.usersCache.find(u => u.username === 'target');

// 特定チャンネルのメッセージをキャッシュから取得
const channelMessages = client.messagesCache.filter(
  m => m.channel_id === 'channel-id'
);

// キャッシュが存在する場合はそれを使い、なければAPIから取得
function getCachedOrFetch(channelId: string) {
  const cached = client.channelsCache.get(channelId);
  if (cached) return Promise.resolve(cached);
  return client.resources.channels.get(channelId);
}
```

## 型引数

```ts
const guilds = new Collection<Snowflake, GatewayGuildCreateDispatchData>();
const channels = new Collection<Snowflake, APIChannel>();
const messages = new Collection<Snowflake, APIMessage>();
const users = new Collection<Snowflake, APIUser>();
```

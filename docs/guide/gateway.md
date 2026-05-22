# Gateway Events

discord-user.js は Discord Gateway に WebSocket で接続し、リアルタイムイベントを受信します。

## 接続

`Client` はログイン時に自動的に Gateway に接続します。手動で接続することも可能です:

```ts
await client.gateway.connect();
await client.gateway.disconnect();
client.gateway.destroy();
```

## イベント一覧

`client.on(event, handler)` または `client.gateway.events.on(event, handler)` で購読します。

### 接続ライフサイクル

| Event | Data Type | Description |
|-------|-----------|-------------|
| `ready` | `GatewayReadyData` | 接続完了。ユーザー情報、セッションIDなどを含む |
| `disconnected` | `{ code: number, reason: string }` | 切断 |
| `resumed` | `unknown` | セッション再開成功 |
| `reconnecting` | `{ delay: number, attempt: number }` | 再接続試行 |
| `debug` | `{ message: string }` | デバッグ情報 |

### メッセージ

| Event | Data Type | Description |
|-------|-----------|-------------|
| `messageCreate` | `GatewayMessageCreateDispatchData` | 新規メッセージ |
| `messageUpdate` | `GatewayMessageUpdateDispatchData` | メッセージ編集 |
| `messageDelete` | `GatewayMessageDeleteDispatchData` | メッセージ削除 |

```ts
client.on('messageCreate', (data) => {
  console.log(`[${data.author?.username}] ${data.content}`);
});
```

### ギルド

| Event | Data Type | Description |
|-------|-----------|-------------|
| `guildCreate` | `GatewayGuildCreateDispatchData` | ギルド参加 / 起動時 |
| `guildUpdate` | `GatewayGuildUpdateDispatchData` | ギルド情報変更 |
| `guildDelete` | `GatewayGuildDeleteDispatchData` | ギルド退出 / キック |

### チャンネル

| Event | Data Type | Description |
|-------|-----------|-------------|
| `channelCreate` | `GatewayChannelModifyDispatchData` | チャンネル作成 |
| `channelUpdate` | `GatewayChannelModifyDispatchData` | チャンネル編集 |
| `channelDelete` | `GatewayChannelModifyDispatchData` | チャンネル削除 |

### ユーザー・プレゼンス

| Event | Data Type | Description |
|-------|-----------|-------------|
| `presenceUpdate` | `GatewayPresenceUpdateDispatchData` | プレゼンス変更 |
| `voiceStateUpdate` | `unknown` | ボイス状態変更 |

### リレーションシップ

| Event | Data Type | Description |
|-------|-----------|-------------|
| `relationshipAdd` | `APIRelationship` | フレンド追加 / リクエスト |
| `relationshipRemove` | `APIRelationship` | フレンド削除 / ブロック解除 |

### 通話

| Event | Data Type | Description |
|-------|-----------|-------------|
| `callCreate` | `Call` | 着信 |
| `callUpdate` | `Call` | 通話状態変更 |
| `callDelete` | `Call` | 通話終了 |

### 設定

| Event | Data Type | Description |
|-------|-----------|-------------|
| `userSettingsUpdate` | `UserSettings` | ユーザー設定変更 |

## GatewayClient

低レベルで Gateway を直接操作することもできます:

```ts
// プレゼンス更新
client.gateway.updatePresence({
  status: 'online',
  activities: [{ name: 'Playing something', type: 0 }],
});

// 音声状態更新
client.gateway.updateVoiceState({
  guild_id: '123',
  channel_id: '456',
  self_mute: false,
  self_deaf: false,
});

// ギルドメンバーリクエスト
client.gateway.requestGuildMembers({
  guild_id: '123',
  query: '',
  limit: 100,
});

// 任意のデータを送信
client.gateway.send({ op: 4, d: { ... } });
```

## Gateway の状態

```ts
console.log(client.gateway.state);
// 'disconnected' | 'connecting' | 'connected' | 'resuming'
```

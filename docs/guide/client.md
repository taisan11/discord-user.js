# Client API

`Client` は discord-user.js のメインエントリポイントです。認証、REST API、Gateway 接続、リソース管理を統合します。

## コンストラクタ

```ts
const client = new Client(options?: ClientOptions);
```

### ClientOptions

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `token` | `string` | — | Discord 認証トークン |
| `fingerprint` | `Fingerprint` | — | フィンガープリント ( Xenon 等から取得) |
| `superProperties` | `Partial<ClientProperties>` | — | クライアントプロパティの上書き |
| `capabilities` | `number` | — | Gateway 機能フラグ |
| `clientState` | `ClientState` | — | クライアント状態 (再開用) |
| `intents` | `number` | — | Gateway Intents |
| `userAgent` | `string` | — | HTTP リクエストの User-Agent |
| `storage` | `KVStorage` | — | トークン/フィンガープリントの永続化先 |
| `cacheOptions` | `CacheOptions` | — | キャッシュ制御設定 |

## プロパティ

### `client.auth`
`AuthClient` のインスタンス。ログイン、登録、MFA などの認証操作を提供します。

### `client.rest`
`RestClient` のインスタンス。低レベルの HTTP リクエストを実行します。

### `client.resources`
`ResourcesClient` のインスタンス。各 Discord API リソースへのアクセスを提供します。

### `client.gateway`
`GatewayClient` のインスタンス。WebSocket 接続を管理します。

### `client.guildsCache`
`Collection<Snowflake, GatewayGuildCreateDispatchData>` — ギルドのキャッシュ。

### `client.channelsCache`
`Collection<Snowflake, APIChannel>` — チャンネルのキャッシュ。

### `client.messagesCache`
`Collection<Snowflake, APIMessage>` — メッセージのキャッシュ。

### `client.usersCache`
`Collection<Snowflake, APIUser>` — ユーザーのキャッシュ。

各キャッシュの詳細は [Cache Management](./cache) を参照してください。

## メソッド

### ログイン

```ts
await client.login(email, password, options?);
```
メールアドレスとパスワードでログインします。MFA が必要な場合は `AuthLoginResponse` の `mfa` フィールドが `true` になります。

```ts
await client.loginWithToken(token);
```
トークンで直接ログインします。Gateway に接続します。

### 接続管理

```ts
await client.connect();
```
Gateway に接続します（`loginWithToken` を使用した場合は自動接続済み）。

```ts
await client.disconnect();
```
Graceful に切断します。

```ts
client.destroy();
```
リソースを全て解放します。キャッシュのクリーンアップタイマーも停止します。

### イベント購読

```ts
client.on('ready', (data) => { /* ... */ });
client.on('messageCreate', (data) => { /* ... */ });
client.once('guildCreate', (data) => { /* ... */ });
```

全てのイベント一覧は [Gateway Events](./gateway) を参照してください。

### リソースアクセス

```ts
const guilds = await client.resources.user.getGuilds();
const channels = await client.resources.channels.get(channelId);
const messages = await client.resources.messages.list(channelId);
const profile = await client.resources.profile.get();
const settings = await client.resources.settings.get();
```

各リソースの詳細は [Resources](./resources) を参照してください。

## ライフサイクル

```
Client 作成
  └─ AuthClient / RestClient / ResourcesClient / GatewayClient を初期化
  └─ キャッシュクリーンアップタイマー開始
  └─ Gateway リスナー登録

login() / loginWithToken()
  └─ 認証処理
  └─ Gateway 接続
  └─ ready イベント

destroy()
  └─ キャッシュクリーンアップ停止
  └─ Gateway 切断・破棄
```

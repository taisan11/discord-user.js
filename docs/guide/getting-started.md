# Getting Started

## Installation

```bash
bun add @taisan11/discord-user.js
```

Node.js でも使用可能です:

```bash
npm install @taisan11/discord-user.js
# or
yarn add @taisan11/discord-user.js
```

## Requirements

- [Bun](https://bun.sh) or Node.js 18+
- Discord ユーザーアカウント (Bot トークンではありません)

## Quick Start

### トークンでログイン

最もシンプルな使い方です。既に Discord トークンを持っている場合:

```ts
import { Client } from '@taisan11/discord-user.js';

const client = new Client({ token: 'YOUR_DISCORD_TOKEN' });

client.on('ready', (data) => {
  console.log(`Logged in as ${data.user.username}`);
});

client.on('messageCreate', (data) => {
  console.log(`[${data.author?.username}] ${data.content}`);
});

await client.connect();
```

### メールアドレスとパスワードでログイン

```ts
import { Client } from '@taisan11/discord-user.js';

const client = new Client();

await client.login('email@example.com', 'your-password');

client.on('ready', (data) => {
  console.log(`Logged in as ${data.user.username}`);
});
```

### トークンをファイルに保存して再利用

```ts
import { join } from 'node:path';
import { homedir } from 'node:os';
import { Client } from '@taisan11/discord-user.js';
import { FileStorage } from '@taisan11/discord-user.js/storage/FileStorage';

const storage = new FileStorage(join(homedir(), '.discord-user-js', 'auth.json'));

const client = new Client({ storage });

client.on('ready', (data) => {
  console.log(`Logged in as ${data.user.username}`);
});

await client.login('email@example.com', 'your-password');
// 2回目以降はトークンがファイルから復元され、再ログイン不要
```

### イベントを購読してメッセージを受信

```ts
client.on('messageCreate', (data) => {
  console.log(`[${data.author?.global_name ?? data.author?.username}] ${data.content}`);
});

client.on('messageUpdate', (data) => {
  console.log(`Message edited: ${data.id}`);
});

client.on('messageDelete', (data) => {
  console.log(`Message deleted: ${data.id}`);
});

client.on('guildCreate', (data) => {
  console.log(`Joined guild: ${data.name}`);
});

client.on('guildDelete', (data) => {
  console.log(`Left guild: ${data.id}`);
});
```

## 次のステップ

- [Client API](./client) — クライアントの詳細な設定とライフサイクル
- [Authentication](./authentication) — ログイン、MFA、トークン管理
- [Gateway Events](./gateway) — 全てのゲートウェイイベント
- [Resources](./resources) — REST API 全リソースの操作方法
- [Cache Management](./cache) — キャッシュの制御とクリーンアップ

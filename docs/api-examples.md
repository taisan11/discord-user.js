# API Examples

## 基本操作

### メッセージの送信と管理

```ts
// メッセージを送信
const msg = await client.resources.messages.create('channel-id', {
  content: 'Hello, world!',
  tts: false,
});

// 埋め込み付きメッセージ
const embed = await client.resources.messages.create('channel-id', {
  content: 'Check this out!',
  embeds: [{
    title: 'My Embed',
    description: 'This is an embedded message',
    color: 0x5865F2,
    fields: [
      { name: 'Field 1', value: 'Value 1', inline: true },
      { name: 'Field 2', value: 'Value 2', inline: true },
    ],
    footer: { text: 'Footer text' },
    timestamp: new Date().toISOString(),
  }],
});

// メッセージを編集
await client.resources.messages.edit('channel-id', 'message-id', {
  content: 'Updated content',
});

// メッセージを削除
await client.resources.messages.delete('channel-id', 'message-id');
```

### ユーザー情報の取得

```ts
// 自分の情報
const me = await client.resources.user.getCurrentUser();
console.log(`ID: ${me.id}`);
console.log(`Name: ${me.username}`);
console.log(`Email: ${me.email}`);
console.log(`Verified: ${me.verified}`);
console.log(`Premium: ${me.premium_type}`);

// 特定ユーザー
const user = await client.resources.user.getUser('target-user-id');
```

### ギルド情報の取得

```ts
// 参加ギルド一覧
const guilds = await client.resources.user.getGuilds({ limit: 200 });

for (const guild of guilds) {
  console.log(`${guild.name} (${guild.id}) - Owner: ${guild.owner}`);
}

// ギルドの詳細
const guildDetail = await client.resources.guilds.get('guild-id', true);
console.log(`Members: ${guildDetail.approximate_member_count}`);
console.log(`Online: ${guildDetail.approximate_presence_count}`);
```

### チャンネル操作

```ts
// DM作成
const dm = await client.resources.user.createDM('user-id');
console.log(`DM Channel ID: ${dm.id}`);

// ギルドのチャンネル一覧
const channels = await client.resources.guilds.getChannels('guild-id');
for (const ch of channels) {
  console.log(`#${ch.name} (${ch.id}) - Type: ${ch.type}`);
}
```

## 高度な使用例

### カスタムステータスの設定

```ts
await client.resources.settings.update({
  custom_status: {
    text: '💻 Coding with discord-user.js',
    emoji_name: '💻',
  },
});
```

### フレンドリクエストの処理

```ts
// 受信したフレンドリクエストを全て承認
const relationships = await client.resources.relationships.list();
for (const rel of relationships) {
  if (rel.type === RelationshipType.IncomingRequest) {
    await client.resources.relationships.acceptIncoming(rel.id);
    console.log(`Accepted friend request from ${rel.user.username}`);
  }
}
```

### メッセージの一括削除

```ts
// 特定チャンネルのメッセージを50件取得して削除
const messages = await client.resources.messages.list('channel-id', { limit: 50 });
const ids = messages.map(m => m.id);
await client.resources.messages.bulkDelete('channel-id', ids);
```

### プロフィールの更新

```ts
await client.resources.profile.updateMyProfile({
  bio: 'discord-user.js で作成されたプロフィール',
  accent_color: 0x5865F2,
  pronouns: 'any',
});
```

### レート制限を意識した大量リクエスト

`RestClient` のレート制限は自動管理されます。大量リクエストも安全に処理できます:

```ts
// 複数ギルドの情報を取得（レート制限は自動待機）
const guildIds = ['123', '456', '789'];
const results = await Promise.all(
  guildIds.map(id => client.resources.guilds.get(id))
);
```

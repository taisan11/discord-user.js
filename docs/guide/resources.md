# Resources

`client.resources` から全ての Discord API リソースにアクセスできます。

```ts
const { user, guilds, channels, messages, settings, profile,
        relationships, connections, billing, safety, experiments,
        invites, voice, auth } = client.resources;
```

## User Resource

```ts
// 自分のユーザー情報
const me = await client.resources.user.getCurrentUser();

// 特定ユーザー情報
const user = await client.resources.user.getUser('user-id');

// プロフィール編集
await client.resources.user.modifyCurrentUser({
  username: 'NewName',
  bio: 'Hello!',
  avatar: null, // アバター削除
  accent_color: 0xFF0000,
  pronouns: 'they/them',
});

// 参加ギルド一覧
const guilds = await client.resources.user.getGuilds({ limit: 200 });

// DM作成
const dm = await client.resources.user.createDM('user-id');

// フレンドノート
const note = await client.resources.user.getNotes('user-id');
await client.resources.user.setNotes('user-id', 'My friend');
```

## Guild Resource

```ts
// ギルド情報
const guild = await client.resources.guilds.get('guild-id', true); // with_counts

// チャンネル一覧
const channels = await client.resources.guilds.getChannels('guild-id');

// メンバー一覧
const members = await client.resources.guilds.getMembers('guild-id', { limit: 100 });

// メンバー検索
const results = await client.resources.guilds.searchMembers('guild-id', 'username');

// BAN管理
await client.resources.guilds.createBan('guild-id', 'user-id', { delete_message_seconds: 86400 });
await client.resources.guilds.removeBan('guild-id', 'user-id');

// ロール一覧
const roles = await client.resources.guilds.getRoles('guild-id');

// 招待一覧
const invites = await client.resources.guilds.getInvites('guild-id');
```

## Channel Resource

```ts
// チャンネル情報
const channel = await client.resources.channels.get('channel-id');

// チャンネル編集
await client.resources.channels.modify('channel-id', {
  name: 'new-name',
  topic: 'New topic',
  nsfw: false,
});

// メッセージ送信 (簡易)
const msg = await client.resources.channels.sendMessage('channel-id', {
  content: 'Hello!',
});

// メッセージ編集
await client.resources.channels.editMessage('channel-id', 'message-id', {
  content: 'Edited!',
});

// バルク削除
await client.resources.channels.bulkDeleteMessages('channel-id', ['msg1', 'msg2']);

// タイピング表示
await client.resources.channels.triggerTyping('channel-id');

// スレッド作成
await client.resources.channels.createThread('channel-id', {
  name: 'New Thread',
  message_id: 'parent-message-id',
});

// スレッド参加/退出
await client.resources.channels.joinThread('channel-id');
await client.resources.channels.leaveThread('channel-id');
```

## Message Resource

`channels` リソースでもメッセージ操作は可能ですが、`messages` リソースはより細かい制御が可能です。

```ts
// メッセージ一覧
const messages = await client.resources.messages.list('channel-id', { limit: 50 });

// メッセージ送信 (リッチ)
const msg = await client.resources.messages.create('channel-id', {
  content: 'Hello!',
  embeds: [{ title: 'Embed', description: '...' }],
  components: [{
    type: 1,
    components: [{ type: 2, label: 'Click', style: 1, custom_id: 'btn' }],
  }],
});

// リアクション
await client.resources.messages.createReaction('channel-id', 'message-id', '🔥');
await client.resources.messages.deleteOwnReaction('channel-id', 'message-id', '🔥');
const reactors = await client.resources.messages.getReactions('channel-id', 'message-id', '🔥');
await client.resources.messages.deleteAllReactions('channel-id', 'message-id');

// クロスホスト
await client.resources.messages.crosspost('channel-id', 'message-id');
```

## Profile Resource

```ts
// 自分のプロフィール
const profile = await client.resources.profile.get();

// 特定ユーザーのプロフィール
const profile = await client.resources.profile.get('user-id');

// プロフィール更新
await client.resources.profile.updateMyProfile({
  bio: 'New bio',
  accent_color: 0x00FF00,
  banner: null,
  pronouns: 'he/him',
  theme_colors: [0xFF0000, 0x00FF00],
});
```

## Relationship Resource

```ts
// フレンド一覧
const friends = await client.resources.relationships.list();

// フレンドリクエスト送信
await client.resources.relationships.sendFriendRequest('username', 'discriminator');

// ユーザーIDでフレンド追加
await client.resources.relationships.add('user-id');

// フレンドリクエスト承認
await client.resources.relationships.acceptIncoming('user-id');

// フレンド削除
await client.resources.relationships.remove('user-id');

// ブロック/ブロック解除
await client.resources.relationships.ignore('user-id');
await client.resources.relationships.unignore('user-id');

// フレンド候補
const suggestions = await client.resources.relationships.getFriendSuggestions();
```

## Settings Resource

```ts
// ユーザー設定取得
const settings = await client.resources.settings.get();

// 設定更新
await client.resources.settings.update({
  status: 'idle',
  theme: 'dark',
  developer_mode: true,
  custom_status: { text: 'Busy' },
});

// ギルド設定
const guildSettings = await client.resources.settings.getGuildSettings('guild-id');
await client.resources.settings.updateGuildSettings('guild-id', { muted: true });
await client.resources.settings.bulkUpdateGuildSettings({
  'guild-1': { muted: true },
  'guild-2': { muted: false },
});

// 音声設定
await client.resources.settings.updateAudioSettings('default', 'user-id', {
  muted: true,
  volume: 80,
});
```

## Connection Resource

```ts
// 連携サービス一覧
const connections = await client.resources.connections.list();

// 連携設定更新
await client.resources.connections.update('spotify', 'connection-id', {
  visibility: 1,
  show_activity: true,
});

// 連携解除
await client.resources.connections.remove('spotify', 'connection-id');
```

## Billing Resource

```ts
// サブスクリプション
const subs = await client.resources.billing.getSubscriptions();
await client.resources.billing.createSubscription({ sku_id: 'nitro-sku-id' });
await client.resources.billing.cancelSubscription('sub-id');

// 支払い方法
const sources = await client.resources.billing.getPaymentSources();
await client.resources.billing.removePaymentSource('source-id');

// ギフトコード
await client.resources.billing.redeemGiftCode('gift-code');
const gifts = await client.resources.billing.getGifts();
```

## Voice Resource

```ts
// ボイスリージョン一覧
const regions = await client.resources.voice.getRegions();

// プッシュトゥトーク (着信)
await client.resources.voice.ring('channel-id', ['user-id-1', 'user-id-2']);
await client.resources.voice.stopRinging('channel-id', ['user-id-1']);

// チャンネルステータス設定
await client.resources.voice.setChannelStatus('channel-id', '🎮 Gaming');
```

## Invite Resource

```ts
// 招待情報取得
const invite = await client.resources.invites.get('invite-code', {
  with_counts: true,
  with_expiration: true,
});

// 招待削除
await client.resources.invites.delete('invite-code');
```

## Auth Resource

```ts
// Eメール変更
await client.resources.auth.changeEmail('new@example.com', 'password');
await client.resources.auth.verifyEmailChangeCode('verification-code');

// 電話番号
await client.resources.auth.addPhone('+1234567890');
await client.resources.auth.verifyPhone('+1234567890', 'sms-code');
await client.resources.auth.removePhone('password');
```

## Experiment Resource

```ts
// A/Bテストの割り当てを取得
const assignments = await client.resources.experiments.getAssignments();
const apexAssignments = await client.resources.experiments.getApexAssignments();
```

## Safety Hub Resource

```ts
// アカウントの安全性ステータス
const safety = await client.resources.safety.getMySafetyHub();

// ファミリーセンター
const familyCenter = await client.resources.safety.getFamilyCenter();
```

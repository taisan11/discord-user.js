# Authentication

## ログイン方法

### メール + パスワード

```ts
const response = await client.auth.login('email@example.com', 'password');

if (response.mfa) {
  // MFA が必要
  const result = await client.auth.verifyMFA('totp', response.ticket, '123456');
} else {
  // ログイン成功
  client.gateway.setToken(response.token!);
  await client.gateway.connect();
}
```

簡易版として `client.login()` も利用できます:

```ts
await client.login('email@example.com', 'password');
// MFA が必要な場合は手動処理が必要
// response.mfa が true の場合、loginWithMFA を呼ぶ
```

### トークン直接ログイン

```ts
await client.loginWithToken('YOUR_DISCORD_TOKEN');
```

### 新規登録

```ts
const response = await client.auth.register({
  username: 'newuser',
  password: 'secure-password',
  email: 'email@example.com',
  // ログイン: captcha キーを指定
  captcha_key: 'captcha-solution',
  // またはフィンガープリント
  fingerprint: '...',
  // invite: 'invite-code', // 招待コード（任意）
  consent: true,
  date_of_birth: '2000-01-01',
  gift_code_sku_id: null,
});
```

## MFA (多要素認証)

対応している認証方式:

```ts
type AuthenticatorType = 'totp' | 'sms' | 'backup' | 'webauthn';

// TOTP で認証
const result = await client.auth.verifyMFA('totp', ticket, '123456');

// SMS コードで認証
const result = await client.auth.verifyMFA('sms', ticket, '123456');

// バックアップコードで認証
const result = await client.auth.verifyMFA('backup', ticket, 'BACKUP-CODE');
```

### MFA 設定の管理

```ts
// TOTP 有効化
await client.resources.auth.enableTOTP('password');

// TOTP 無効化
await client.resources.auth.disableTOTP('code');

// SMS 有効化
await client.resources.auth.enableSMS('+1234567890');

// SMS 無効化
await client.resources.auth.disableSMS('code');

// バックアップコード取得
const { codes } = await client.resources.auth.getBackupCodes('password');

// バックアップコード再生成
const { codes } = await client.resources.auth.regenerateBackupCodes('password');
```

## トークン管理

### TokenStore

トークンは `TokenStore` で管理されます。`storage` オプションを指定すると自動的に保存・復元されます。

```ts
// トークンの保存
client.auth.tokens.set(token);

// トークンの取得
client.auth.tokens.get(); // 現在のトークン | null

// トークンの削除
client.auth.tokens.remove();
```

### ストレージ

`FileStorage` を使用するとトークンをファイルに永続化できます:

```ts
import { FileStorage } from '@taisan11/discord-user.js/storage/FileStorage';
import { join } from 'node:path';
import { homedir } from 'node:os';

const storage = new FileStorage(join(homedir(), '.discord-user-js', 'auth.json'));

const client = new Client({ storage });
await client.login('email@example.com', 'password');
// 次回以降はトークンが自動復元され、ログイン不要
```

カスタムストレージを実装する場合は `KVStorage` インターフェースに準拠します:

```ts
interface KVStorage {
  get(key: string): string | null | Promise<string | null>;
  set(key: string, value: string): void | Promise<void>;
  remove(key: string): void | Promise<void>;
}
```

## フィンガープリント

フィンガープリントは Discord がクライアントを識別するために使用します。

```ts
// 新しいフィンガープリントを生成
const fingerprint = await client.auth.createFingerprint();

// 手動設定
client.setFingerprint(fingerprint);
```

## パスワード管理

```ts
// パスワードリセット
await client.auth.forgotPassword('email@example.com');

// パスワードリセット (トークンを使用)
await client.auth.resetPassword('reset-token', 'new-password');

// パスワード強度チェック
const strength = await client.auth.validatePassword('my-password');
```

## セッション管理

```ts
// セッション一覧
const sessions = await client.auth.getSessions();

// 特定セッションをログアウト
await client.auth.logoutSessions(['session-id-hash-1', 'session-id-hash-2']);

// 現在のセッションをログアウト
await client.auth.logout();
```

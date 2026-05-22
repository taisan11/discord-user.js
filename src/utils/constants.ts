export const API_VERSION = 'v9' as const;

export const BASE_URL = `https://discord.com/api/${API_VERSION}` as const;

export const CDN_URL = 'https://cdn.discordapp.com' as const;

export const GATEWAY_URL = 'wss://gateway.discord.gg' as const;

export const DEFAULT_USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) discord/0.0.171 Chrome/134.0.6998.179 Electron/35.1.5 Safari/537.36' as const;

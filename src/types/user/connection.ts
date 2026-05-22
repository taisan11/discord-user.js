import type { Snowflake } from 'discord-api-types/v10';

export interface APIConnection {
  id: string;
  type: ConnectionType;
  name: string;
  verified: boolean;
  metadata?: Record<string, unknown>;
  revoked: boolean;
  integrations?: ConnectionIntegration[];
  friend_sync: boolean;
  show_activity: boolean;
  two_way_link: boolean;
  visibility: ConnectionVisibility;
  access_token?: string;
}

export type ConnectionType =
  | 'battlenet'
  | 'crunchyroll'
  | 'ebay'
  | 'epicgames'
  | 'facebook'
  | 'github'
  | 'instagram'
  | 'leagueoflegends'
  | 'paypal'
  | 'playstation'
  | 'reddit'
  | 'riotsocial'
  | 'roblox'
  | 'samsung'
  | 'spotify'
  | 'skype'
  | 'steam'
  | 'tiktok'
  | 'twitch'
  | 'twitter'
  | 'xbox'
  | 'youtube';

export enum ConnectionVisibility {
  None = 0,
  Everyone = 1,
}

export interface ConnectionIntegration {
  id: Snowflake;
  type: ConnectionIntegrationType;
  account: { id: string; name: string };
  guild: { id: Snowflake; name: string };
}

export type ConnectionIntegrationType = 'twitch' | 'youtube' | 'discord';

export interface ConsoleDevice {
  id: string;
  name: string;
  platform: string;
}

export interface Subreddit {
  id: number;
  subscribers: number;
  url: string;
}

export interface LinkedConnection {
  platform_name: string;
  platform_username: string;
  metadata_values: Record<string, unknown>;
}

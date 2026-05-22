import type { APIUser, Snowflake } from 'discord-api-types/v10';

import type { APIConnection } from './connection';

export interface UserProfile {
  user?: APIUser;
  connected_accounts?: APIConnection[];
  guild_member_profile?: GuildMemberProfile;
  application_role_connections?: ApplicationRoleConnection[];
  badges?: Badge[];
  bio?: string;
  accent_color?: number | null;
  banner?: string | null;
  pronouns?: string;
  monetization_state?: number;
  mutually_connected_users?: string[];
  profile_effect?: ProfileEffect | null;
  display_name_style?: DisplayNameStyle | null;
  avatar_decoration_data?: AvatarDecoration | null;
  collectibles?: Collectibles;
  primary_guild?: PrimaryGuild | null;
  premium_since?: string | null;
  premium_guild_since?: string | null;
  premium_state?: PremiumState;
  theme_colors?: [number, number];
  guild_id?: Snowflake;
}

export interface GuildMemberProfile {
  guild_id: Snowflake;
  guild_name: string;
  guild_icon: string | null;
}

export interface ApplicationRoleConnection {
  platform_name: string;
  platform_username: string;
  metadata_values: Record<string, unknown>;
}

export interface Badge {
  id: Snowflake;
  type: BadgeType;
  description: string;
  icon: string;
  link?: string;
}

export enum BadgeType {
  Partner = 1,
  Hypesquad = 2,
  HypeSquadOnlineHouse1 = 3,
  HypeSquadOnlineHouse2 = 4,
  HypeSquadOnlineHouse3 = 5,
  BugHunterLevel1 = 7,
  HypeSquadOnlineHouse4 = 8,
  EarlySupporter = 9,
  BugHunterLevel2 = 10,
  Developer = 12,
  ActiveDeveloper = 14,
}

export interface ProfileEffect {
  type: number;
  id: Snowflake;
  config?: ProfileEffectConfig;
}

export interface ProfileEffectConfig {
  idle_idle_effect?: string;
  idle_effect?: string;
  effect_description?: string;
}

export interface DisplayNameStyle {
  font_id?: string;
  effect_id?: string;
  colors?: number[];
}

export interface AvatarDecoration {
  asset: string;
  sku_id: Snowflake;
  expires_at?: number;
}

export interface Collectibles {
  nameplate?: Nameplate;
}

export interface Nameplate {
  name: string;
  description?: string;
}

export interface PrimaryGuild {
  identity_guild_id?: Snowflake;
  identity_enabled?: boolean;
  badge?: string;
  tag?: string;
}

export interface PremiumState {
  premium_source?: number;
  premium_subscription_type?: number;
  premium_subscription_group_role?: string;
}

export interface ProfileMetadata {
  guild_id?: Snowflake;
}

export interface GameWidget {
  data: GameWidgetData;
  id: Snowflake;
  updated_at: string;
}

export interface GameWidgetData {
  type: 'favorite_games' | 'played_games' | 'current_games' | 'want_to_play_games' | 'application';
  games?: GameWidgetGame[];
  application_id?: Snowflake;
}

export interface GameWidgetGame {
  game_id: Snowflake;
  comment?: string;
  tags?: string[];
}

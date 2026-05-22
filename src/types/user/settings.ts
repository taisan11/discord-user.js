import type { Snowflake } from 'discord-api-types/v10';

export interface UserSettings {
  locale: string;
  theme: 'dark' | 'light' | 'midnight';
  status: 'online' | 'idle' | 'dnd' | 'invisible';
  custom_status?: CustomStatus | null;
  guild_folders: GuildFolder[];
  friend_source_flags: {
    all?: boolean;
    mutual_guilds?: boolean;
    mutual_friends?: boolean;
    friend_of_friend?: boolean;
    guild_member?: boolean;
  };
  explicit_content_filter: 0 | 1 | 2;
  afk_timeout: number;
  show_current_game: boolean;
  stream_notifications_enabled: boolean;
  developer_mode: boolean;
  message_display_compact: boolean;
  render_embeds: boolean;
  render_reactions: boolean;
  render_stickers: boolean;
  animate_stickers: 0 | 1 | 2;
  animate_emoji: boolean;
  inline_attachment_media: boolean;
  inline_embed_media: boolean;
  gif_auto_play: boolean;
  view_nsfw_guilds: boolean;
  detect_platform_accounts: boolean;
  default_guilds_restricted: boolean;
  enable_tts_command: boolean;
  convert_emoticons: boolean;
  expression_deprecation_tooltip_disclaimer: boolean;
  passwordless: boolean;
  contact_sync_enabled: boolean;
  native_phone_integration_enabled: boolean;
  accessibility_vibration_enabled: boolean;
  allow_accessibility_detection: boolean;
  screenshot_protection_disabled?: boolean;
  timezone_offset: number;
  disable_games_tab: boolean;
  activity_restricted_guild_ids: Snowflake[];
  activity_joining_restricted_guild_ids: Snowflake[];
}

export interface CustomStatus {
  text?: string;
  emoji_id?: Snowflake | null;
  emoji_name?: string | null;
  expires_at?: string | null;
}

export interface GuildFolder {
  id: Snowflake | null;
  name: string | null;
  color: number | null;
  guild_ids: Snowflake[];
}

export interface NotificationSettings {
  flags: number;
}

export interface EmailSettings {
  initialized: boolean;
  categories: Record<string, boolean>;
}

export interface Consents {
  personalization: boolean;
  usage_statistics: boolean;
}

export interface UserGuildSettings {
  guild_id: Snowflake;
  channel_overrides: Record<Snowflake, GuildChannelOverride>;
  muted: boolean;
  mute_config?: MuteConfig | null;
  message_notifications: number;
  mobile_push: boolean;
  suppress_everyone: boolean;
  suppress_roles: boolean;
  notify_highlights: boolean;
  hide_muted_channels: boolean;
  flags: number;
}

export interface GuildChannelOverride {
  muted: boolean;
  mute_config?: MuteConfig | null;
  message_notifications: number;
  collapsed: boolean;
}

export interface MuteConfig {
  end_time: string | null;
  selected_time_window: number;
}

export interface AudioSettings {
  user_id: Snowflake;
  muted?: boolean;
  volume?: number;
  soundboard_muted?: boolean;
}

export interface NotificationSnapshot {
  id: Snowflake;
}

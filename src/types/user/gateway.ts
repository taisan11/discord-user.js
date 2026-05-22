import type { Snowflake } from 'discord-api-types/v10';

export const UserCapabilities = {
  LAZY_USER_NOTES: 1 << 0,
  NO_AFFINE_USER_IDS: 1 << 1,
  VERSIONED_READ_STATES: 1 << 2,
  VERSIONED_USER_GUILD_SETTINGS: 1 << 3,
  DEDUPE_USER_OBJECTS: 1 << 4,
  PRIORITIZED_READY_PAYLOAD: 1 << 5,
  MULTIPLE_GUILD_EXPERIMENT_POPULATIONS: 1 << 6,
  NON_CHANNEL_READ_STATES: 1 << 7,
  AUTH_TOKEN_REFRESH: 1 << 8,
  USER_SETTINGS_PROTO: 1 << 9,
  CLIENT_STATE_V2: 1 << 10,
  PASSIVE_GUILD_UPDATE: 1 << 11,
  AUTO_CALL_CONNECT: 1 << 12,
  DEBOUNCE_MESSAGE_REACTIONS: 1 << 13,
  PASSIVE_GUILD_UPDATE_V2: 1 << 14,
  AUTO_LOBBY_CONNECT: 1 << 16,
  CONSOLIDATED_ALERTS: 1 << 17,
  RECIPIENT_REMOVE_REFRESH: 1 << 18,
  RELATIONSHIP_EVENT_CAPS: 1 << 23,
} as const;

export const UserIntents = {
  PRIVATE_CHANNELS: 1 << 18,
  CALLS: 1 << 19,
  USER_RELATIONSHIPS: 1 << 22,
  USER_PRESENCE: 1 << 23,
  LOBBIES: 1 << 27,
  LOBBY_DELETE: 1 << 28,
} as const;

export const UserGatewayOpcodes = {
  RequestCallConnect: 13,
  GuildSubscriptions: 14,
  LobbyVoiceStates: 17,
  StreamCreate: 18,
  StreamDelete: 19,
  WatchStream: 20,
  StreamPing: 21,
  StreamSetPaused: 22,
  RequestForumUnreads: 28,
  RemoteCommand: 29,
  RequestDeletedEntityIDs: 30,
  RequestSoundboardSounds: 31,
  SpeedTestCreate: 32,
  SpeedTestDelete: 33,
  RequestLastMessages: 34,
  SearchRecentMembers: 35,
  RequestChannelStatuses: 36,
  GuildSubscriptionsBulk: 37,
  GuildChannelsResync: 38,
  RequestChannelMemberCount: 39,
  QoSHeartbeat: 40,
  UpdateTimeSpentSessionID: 41,
  LobbyVoiceServerPing: 42,
  RequestChannelInfo: 43,
} as const;

export const UserGatewayEvents = {
  ReadySupplemental: 'READY_SUPPLEMENTAL',
  ActivityInviteCreate: 'ACTIVITY_INVITE_CREATE',
  AuthSessionChange: 'AUTH_SESSION_CHANGE',
  AuthenticatorCreate: 'AUTHENTICATOR_CREATE',
  AuthenticatorUpdate: 'AUTHENTICATOR_UPDATE',
  AuthenticatorDelete: 'AUTHENTICATOR_DELETE',
  BillingPopupBridgeCallback: 'BILLING_POPUP_BRIDGE_CALLBACK',
  CallCreate: 'CALL_CREATE',
  CallUpdate: 'CALL_UPDATE',
  CallDelete: 'CALL_DELETE',
  CallRing: 'CALL_RING',
  ChannelRecipientAdd: 'CHANNEL_RECIPIENT_ADD',
  ChannelRecipientRemove: 'CHANNEL_RECIPIENT_REMOVE',
  ChannelUnreadUpdate: 'CHANNEL_UNREAD_UPDATE',
  ChannelMemberCountUpdate: 'CHANNEL_MEMBER_COUNT_UPDATE',
  ChannelStatuses: 'CHANNEL_STATUSES',
  UserSettingsUpdate: 'USER_SETTINGS_UPDATE',
  UserSettingsProtoUpdate: 'USER_SETTINGS_PROTO_UPDATE',
  UserGuildSettingsUpdate: 'USER_GUILD_SETTINGS_UPDATE',
  UserRequiredActionUpdate: 'USER_REQUIRED_ACTION_UPDATE',
  UserConnectionsUpdate: 'USER_CONNECTIONS_UPDATE',
  NotificationSettingsUpdate: 'NOTIFICATION_SETTINGS_UPDATE',
  RelationshipAdd: 'RELATIONSHIP_ADD',
  RelationshipUpdate: 'RELATIONSHIP_UPDATE',
  RelationshipRemove: 'RELATIONSHIP_REMOVE',
  GameRelationshipAdd: 'GAME_RELATIONSHIP_ADD',
  GameRelationshipRemove: 'GAME_RELATIONSHIP_REMOVE',
  FriendSuggestionCreate: 'FRIEND_SUGGESTION_CREATE',
  FriendSuggestionDelete: 'FRIEND_SUGGESTION_DELETE',
  LastMessages: 'LAST_MESSAGES',
  SessionReplace: 'SESSION_REPLACE',
  UserNoteUpdate: 'USER_NOTE_UPDATE',
  VoiceChannelStatusUpdate: 'VOICE_CHANNEL_STATUS_UPDATE',
  VoiceChannelStartTimeUpdate: 'VOICE_CHANNEL_START_TIME_UPDATE',
  GiftCodeUpdate: 'GIFT_CODE_UPDATE',
  LobbyCreate: 'LOBBY_CREATE',
  LobbyUpdate: 'LOBBY_UPDATE',
  LobbyDelete: 'LOBBY_DELETE',
  LobbyMemberAdd: 'LOBBY_MEMBER_ADD',
  LobbyMemberUpdate: 'LOBBY_MEMBER_UPDATE',
  LobbyMemberRemove: 'LOBBY_MEMBER_REMOVE',
  LobbyMessageCreate: 'LOBBY_MESSAGE_CREATE',
  LobbyMessageUpdate: 'LOBBY_MESSAGE_UPDATE',
  LobbyMessageDelete: 'LOBBY_MESSAGE_DELETE',
  LobbyVoiceServerUpdate: 'LOBBY_VOICE_SERVER_UPDATE',
  LobbyVoiceStateUpdate: 'LOBBY_VOICE_STATE_UPDATE',
  SpeedTestCreate: 'SPEED_TEST_CREATE',
  SpeedTestUpdate: 'SPEED_TEST_UPDATE',
  SpeedTestDelete: 'SPEED_TEST_DELETE',
  StreamCreate: 'STREAM_CREATE',
  StreamUpdate: 'STREAM_UPDATE',
  StreamDelete: 'STREAM_DELETE',
  StreamServerUpdate: 'STREAM_SERVER_UPDATE',
  PassiveUpdateV1: 'PASSIVE_UPDATE_V1',
  PassiveUpdateV2: 'PASSIVE_UPDATE_V2',
  NotificationCenter: 'NOTIFICATION_CENTER',
  QuestUpdate: 'QUEST_UPDATE',
  AudioSettingsUpdate: 'AUDIO_SETTINGS_UPDATE',
  SoundboardSounds: 'SOUNDBOARD_SOUNDS',
  ChannelInfo: 'CHANNEL_INFO',
} as const;

export type UserGatewayEventName = (typeof UserGatewayEvents)[keyof typeof UserGatewayEvents];

export interface ClientState {
  guild_hashes: Record<string, GuildHash>;
  highest_last_message_id?: Snowflake;
  read_state_version?: number;
  user_guild_settings_version?: number;
  user_notes_version?: number;
  relationships_version?: number;
  guild_versions?: Record<string, number>;
  private_channels_version?: number;
}

export interface GuildHash {
  version: number;
  ids: Snowflake[];
  invalid?: Snowflake[];
}

export interface ReadySupplementalData {
  merged_members: unknown[];
  guild_experiments: unknown[][];
  friend_suggestion_count: number;
  user_notes?: Record<Snowflake, string>;
  connected_accounts?: unknown[];
  consents?: unknown;
  country_code?: string;
}

export interface IdentifyProperties {
  os: string;
  browser: string;
  device: string;
  system_locale: string;
  browser_user_agent: string;
  browser_version: string;
  os_version: string;
  referrer: string;
  referring_domain: string;
  referrer_current: string;
  referring_domain_current: string;
  release_channel: string;
  client_build_number: number;
  client_event_source: null;
  client_version?: string;
  client_launch_id?: string;
  client_heartbeat_session_id?: string;
  remote_diagnostics_enabled?: boolean;
  launch_signature?: string;
  has_client_mods?: boolean;
  os_arch?: string;
  app_arch?: string;
  native_build_number?: number;
  installation_id?: string;
}

export { AuthClient, FingerprintManager, TokenStore } from './auth';
export type { AuthClientOptions } from './auth';

export { Client } from './client';
export type { ClientOptions } from './client';

export {
  GatewayClient,
  EventDispatcher,
  Heartbeater,
  IdentifyBuilder,
  ReconnectStrategy,
  ActivityType,
  GatewayOpcode,
} from './gateway';
export type {
  GatewayOptions,
  GatewayState,
  GatewayEventMap,
  GatewayReadyData,
  PresenceUpdate,
  Activity,
  IdentifyPayload,
} from './gateway';

export {
  ResourcesClient,
  BaseResource,
  UserResource,
  RelationshipResource,
  SettingsResource,
  ProfileResource,
  ConnectionResource,
  SafetyHubResource,
  BillingResource,
  ExperimentResource,
  ChannelResource,
  MessageResource,
  GuildResource,
  InviteResource,
  VoiceResource,
  AuthResource,
} from './resources';
export type {
  ModifyCurrentUserOptions,
  GetUserGuildsQuery,
  UserGuild,
} from './resources/UserResource';
export type { ModifyChannelOptions } from './resources/ChannelResource';
export type { CreateMessageOptions, EditMessageOptions } from './resources/MessageResource';
export type { GuildSearchResult } from './resources/GuildResource';
export type { ModifyProfileOptions } from './resources/ProfileResource';

export {
  RestClient,
  RateLimiter,
  DiscordAPIError,
  buildHeaders,
  buildSuperProperties,
  buildAuthorization,
} from './rest';
export type { HttpMethod, RestClientOptions, ClientProperties, RequestHeaders } from './rest';

export { Collection } from './structure/Collection';

export * from './types';
export * from './utils';

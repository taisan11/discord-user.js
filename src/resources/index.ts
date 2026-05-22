import type { APIChannel, APIMessage, APIUser, Snowflake } from 'discord-api-types/v10';
import type { GatewayGuildCreateDispatchData } from 'discord-api-types/v10';

import { RestClient } from '../rest';
import { Collection } from '../structure/Collection';
import { AuthResource } from './AuthResource';
import { BillingResource } from './BillingResource';
import { ChannelResource } from './ChannelResource';
import { ConnectionResource } from './ConnectionResource';
import { ExperimentResource } from './ExperimentResource';
import { GuildResource } from './GuildResource';
import { InviteResource } from './InviteResource';
import { MessageResource } from './MessageResource';
import { ProfileResource } from './ProfileResource';
import { RelationshipResource } from './RelationshipResource';
import { SafetyHubResource } from './SafetyHubResource';
import { SettingsResource } from './SettingsResource';
import { UserResource } from './UserResource';
import { VoiceResource } from './VoiceResource';

export interface CacheOptions {
  maxGuilds?: number;
  maxChannels?: number;
  maxMessages?: number;
  maxUsers?: number;
  cleanupInterval?: number;
}

const defaultCacheOptions: Required<CacheOptions> = {
  maxGuilds: 1_000,
  maxChannels: 2_000,
  maxMessages: 500,
  maxUsers: 1_000,
  cleanupInterval: 300_000,
};

export class ResourcesClient {
  public readonly user: UserResource;
  public readonly relationships: RelationshipResource;
  public readonly settings: SettingsResource;
  public readonly profile: ProfileResource;
  public readonly connections: ConnectionResource;
  public readonly safety: SafetyHubResource;
  public readonly billing: BillingResource;
  public readonly experiments: ExperimentResource;
  public readonly channels: ChannelResource;
  public readonly messages: MessageResource;
  public readonly guilds: GuildResource;
  public readonly invites: InviteResource;
  public readonly voice: VoiceResource;
  public readonly auth: AuthResource;

  public readonly guildsCache = new Collection<Snowflake, GatewayGuildCreateDispatchData>();
  public readonly channelsCache = new Collection<Snowflake, APIChannel>();
  public readonly messagesCache = new Collection<Snowflake, APIMessage>();
  public readonly usersCache = new Collection<Snowflake, APIUser>();

  private cacheOptions: Required<CacheOptions>;
  private cleanupTimer: ReturnType<typeof setInterval> | null = null;

  constructor(public readonly rest: RestClient, cacheOptions?: CacheOptions) {
    this.cacheOptions = { ...defaultCacheOptions, ...cacheOptions };

    this.user = new UserResource(rest);
    this.relationships = new RelationshipResource(rest);
    this.settings = new SettingsResource(rest);
    this.profile = new ProfileResource(rest);
    this.connections = new ConnectionResource(rest);
    this.safety = new SafetyHubResource(rest);
    this.billing = new BillingResource(rest);
    this.experiments = new ExperimentResource(rest);
    this.channels = new ChannelResource(rest);
    this.messages = new MessageResource(rest);
    this.guilds = new GuildResource(rest);
    this.invites = new InviteResource(rest);
    this.voice = new VoiceResource(rest);
    this.auth = new AuthResource(rest);
  }

  private sweepCache<K, V>(cache: Collection<K, V>, maxSize: number): void {
    if (cache.size > maxSize) {
      const deleteCount = cache.size - maxSize;
      const keys = [...cache.keys()].slice(0, deleteCount);
      for (const key of keys) {
        cache.delete(key);
      }
    }
  }

  private sweepCaches(): void {
    this.sweepCache(this.messagesCache, this.cacheOptions.maxMessages);
    this.sweepCache(this.usersCache, this.cacheOptions.maxUsers);
    this.sweepCache(this.guildsCache, this.cacheOptions.maxGuilds);
    this.sweepCache(this.channelsCache, this.cacheOptions.maxChannels);
  }

  startCacheCleanup(): void {
    this.stopCacheCleanup();
    this.cleanupTimer = setInterval(() => {
      this.sweepCaches();
    }, this.cacheOptions.cleanupInterval);
  }

  stopCacheCleanup(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
      this.cleanupTimer = null;
    }
  }

  setCacheOptions(options: CacheOptions): void {
    this.cacheOptions = { ...this.cacheOptions, ...options };
  }
}

export { BaseResource } from './BaseResource';
export * from './UserResource';
export * from './RelationshipResource';
export * from './SettingsResource';
export * from './ProfileResource';
export * from './ConnectionResource';
export * from './SafetyHubResource';
export * from './BillingResource';
export * from './ExperimentResource';
export * from './ChannelResource';
export * from './MessageResource';
export * from './GuildResource';
export * from './InviteResource';
export * from './VoiceResource';
export * from './AuthResource';

import type { APIUser } from 'discord-api-types/v10';

import { AuthClient } from '../auth';
import { GatewayClient, type GatewayEventMap, type GatewayReadyData } from '../gateway';
import { ResourcesClient, type CacheOptions } from '../resources';
import { RestClient } from '../rest';
import type { ClientProperties } from '../rest/Headers';
import type { KVStorage } from '../storage/Storage';
import type { ClientState, Fingerprint, LoginSource, RegisterJSONBody } from '../types';
import { UserCapabilities } from '../types/user/gateway';

export interface ClientOptions {
  token?: string;
  fingerprint?: Fingerprint;
  superProperties?: Partial<ClientProperties>;
  capabilities?: number;
  clientState?: ClientState;
  intents?: number;
  userAgent?: string;
  storage?: KVStorage;
  cacheOptions?: CacheOptions;
}

export class Client {
  public readonly auth: AuthClient;
  public readonly rest: RestClient;
  public readonly resources: ResourcesClient;
  public readonly gateway: GatewayClient;

  get guildsCache() { return this.resources.guildsCache; }
  get channelsCache() { return this.resources.channelsCache; }
  get messagesCache() { return this.resources.messagesCache; }
  get usersCache() { return this.resources.usersCache; }

  private options: ClientOptions;

  constructor(options: ClientOptions = {}) {
    this.options = options;

    this.auth = new AuthClient({
      token: options.token,
      fingerprint: options.fingerprint,
      storage: options.storage,
    });

    this.rest = this.auth.rest;
    if (options.userAgent) {
      this.rest.setUserAgent(options.userAgent);
    }

    this.resources = new ResourcesClient(this.rest, options.cacheOptions);
    this.resources.startCacheCleanup();

    this.gateway = new GatewayClient({
      token: options.token ?? '',
      capabilities: options.capabilities ?? this.defaultCapabilities,
      clientState: options.clientState,
    });

    this.setupGatewayListeners();
  }

  get user() {
    return this.resources.user;
  }

  get channels() {
    return this.resources.channels;
  }

  get guilds() {
    return this.resources.guilds;
  }

  get messages() {
    return this.resources.messages;
  }

  get relationships() {
    return this.resources.relationships;
  }

  get settings() {
    return this.resources.settings;
  }

  get profile() {
    return this.resources.profile;
  }

  get connections() {
    return this.resources.connections;
  }

  get safety() {
    return this.resources.safety;
  }

  get billing() {
    return this.resources.billing;
  }

  get invites() {
    return this.resources.invites;
  }

  get voice() {
    return this.resources.voice;
  }

  get experiments() {
    return this.resources.experiments;
  }

  get authResource() {
    return this.resources.auth;
  }

  private get defaultCapabilities(): number {
    return (
      UserCapabilities.VERSIONED_READ_STATES |
      UserCapabilities.VERSIONED_USER_GUILD_SETTINGS |
      UserCapabilities.DEDUPE_USER_OBJECTS |
      UserCapabilities.PRIORITIZED_READY_PAYLOAD |
      UserCapabilities.MULTIPLE_GUILD_EXPERIMENT_POPULATIONS |
      UserCapabilities.NON_CHANNEL_READ_STATES |
      UserCapabilities.AUTH_TOKEN_REFRESH |
      UserCapabilities.USER_SETTINGS_PROTO |
      UserCapabilities.CLIENT_STATE_V2 |
      UserCapabilities.PASSIVE_GUILD_UPDATE |
      UserCapabilities.AUTO_CALL_CONNECT |
      UserCapabilities.DEBOUNCE_MESSAGE_REACTIONS |
      UserCapabilities.PASSIVE_GUILD_UPDATE_V2 |
      UserCapabilities.CONSOLIDATED_ALERTS |
      UserCapabilities.RECIPIENT_REMOVE_REFRESH |
      UserCapabilities.RELATIONSHIP_EVENT_CAPS
    );
  }

  private setupGatewayListeners(): void {
    this.gateway.events.on('ready', (data: GatewayReadyData) => {
      const token = this.rest.getToken();
      if (data.auth_session_id_hash && token) {
        this.auth.tokens.set(token);
      }

      const user: APIUser = data.user as unknown as APIUser;
      this.usersCache.set(user.id, user);
    });

    this.gateway.events.on('guildCreate', (data) => {
      this.guildsCache.set(data.id, data);
    });

    this.gateway.events.on('guildUpdate', (data) => {
      const cached = this.guildsCache.get(data.id);
      if (cached) {
        this.guildsCache.set(data.id, { ...cached, ...data });
      }
    });

    this.gateway.events.on('guildDelete', (data) => {
      this.guildsCache.delete(data.id);
    });

    this.gateway.events.on('channelCreate', (data) => {
      this.channelsCache.set(data.id, data);
    });

    this.gateway.events.on('channelUpdate', (data) => {
      this.channelsCache.set(data.id, data);
    });

    this.gateway.events.on('channelDelete', (data) => {
      this.channelsCache.delete(data.id);
    });

    this.gateway.events.on('messageCreate', (data) => {
      this.messagesCache.set(data.id, data);
      if (data.author) {
        this.usersCache.set(data.author.id, data.author as unknown as APIUser);
      }
    });

    this.gateway.events.on('messageUpdate', (data) => {
      this.messagesCache.set(data.id, data);
    });

    this.gateway.events.on('messageDelete', (data) => {
      this.messagesCache.delete(data.id);
    });
  }

  async login(
    email: string,
    password: string,
    options?: {
      undelete?: boolean;
      login_source?: LoginSource | null;
    },
  ): Promise<void> {
    const response = await this.auth.login(email, password, options);

    if (response.mfa) {
      return;
    }

    this.gateway.setToken(response.token!);
    await this.gateway.connect();
  }

  async loginWithToken(token: string): Promise<void> {
    this.rest.setToken(token);
    this.auth.tokens.set(token);
    this.gateway.setToken(token);
    await this.gateway.connect();
  }

  async register(options: RegisterJSONBody): Promise<void> {
    const response = await this.auth.register(options);

    if (response.token) {
      this.gateway.setToken(response.token);
      await this.gateway.connect();
    }
  }

  on<K extends keyof GatewayEventMap>(event: K, handler: (data: GatewayEventMap[K]) => void): this {
    this.gateway.events.on(event, handler);
    return this;
  }

  once<K extends keyof GatewayEventMap>(event: K, handler: (data: GatewayEventMap[K]) => void): this {
    this.gateway.events.once(event, handler);
    return this;
  }

  async connect(): Promise<void> {
    await this.gateway.connect();
  }

  async disconnect(): Promise<void> {
    this.gateway.disconnect();
  }

  destroy(): void {
    this.resources.stopCacheCleanup();
    this.gateway.destroy();
  }

  setFingerprint(fingerprint: Fingerprint): void {
    this.auth.fingerprint.set(fingerprint);
    this.rest.setFingerprint(fingerprint);
  }
}

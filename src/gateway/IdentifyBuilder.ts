import type { Snowflake } from 'discord-api-types/v10';

import type { ClientState, IdentifyProperties } from '../types';
import { GatewayOpcode } from './Opcodes';

export interface PresenceUpdate {
  status: 'online' | 'idle' | 'dnd' | 'invisible';
  since?: number;
  activities?: Activity[];
  afk?: boolean;
}

export interface Activity {
  name: string;
  type: ActivityType;
  url?: string;
  state?: string;
  details?: string;
  timestamps?: { start?: number; end?: number };
  assets?: { large_image?: string; large_text?: string; small_image?: string; small_text?: string };
  party?: { id?: string; size?: [number, number] };
  secrets?: { join?: string; spectate?: string; match?: string };
  instance?: boolean;
  flags?: number;
  emoji?: { name: string; id?: Snowflake; animated?: boolean };
}

export enum ActivityType {
  Playing = 0,
  Streaming = 1,
  Listening = 2,
  Watching = 3,
  Custom = 4,
  Competing = 5,
}

export interface IdentifyPayload {
  op: typeof GatewayOpcode.Identify;
  d: {
    token: string;
    capabilities: number;
    properties: IdentifyProperties;
    presence?: PresenceUpdate;
    compress?: boolean;
    client_state?: ClientState;
    large_threshold?: number;
  };
}

export class IdentifyBuilder {
  private capabilities = 0;
  private presence?: PresenceUpdate;
  private properties: IdentifyProperties;
  private clientState?: ClientState;
  private compress = false;
  private largeThreshold = 250;

  constructor() {
    this.properties = {
      os: 'Mac OS X',
      browser: 'Discord Client',
      device: '',
      system_locale: 'en-US',
      browser_user_agent: '',
      browser_version: '0.0.1',
      os_version: '10.15.7',
      referrer: '',
      referring_domain: '',
      referrer_current: '',
      referring_domain_current: '',
      release_channel: 'stable',
      client_build_number: 396858,
      client_event_source: null,
      client_version: '0.0.171',
      client_launch_id: '',
      client_heartbeat_session_id: '',
      has_client_mods: false,
      launch_signature: '',
      os_arch: 'x64',
      app_arch: 'x64',
      native_build_number: 0,
      installation_id: '',
    };
  }

  addCapability(cap: number): this {
    this.capabilities |= cap;
    return this;
  }

  setCapabilities(caps: number): this {
    this.capabilities = caps;
    return this;
  }

  setPresence(presence: PresenceUpdate): this {
    this.presence = presence;
    return this;
  }

  setProperties(properties: IdentifyProperties): this {
    this.properties = { ...this.properties, ...properties };
    return this;
  }

  setClientState(state: ClientState): this {
    this.clientState = state;
    return this;
  }

  setCompress(compress: boolean): this {
    this.compress = compress;
    return this;
  }

  setLargeThreshold(n: number): this {
    this.largeThreshold = n;
    return this;
  }

  build(token: string): IdentifyPayload {
    return {
      op: GatewayOpcode.Identify,
      d: {
        token,
        capabilities: this.capabilities,
        properties: this.properties,
        presence: this.presence,
        compress: this.compress,
        client_state: this.clientState,
        large_threshold: this.largeThreshold,
      },
    };
  }
}

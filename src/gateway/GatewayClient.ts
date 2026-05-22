import { inflateRawSync } from 'node:zlib';

import type {
  GatewayChannelModifyDispatchData,
  GatewayDispatchPayload,
  GatewayGuildCreateDispatchData,
  GatewayGuildDeleteDispatchData,
  GatewayGuildUpdateDispatchData,
  GatewayMessageCreateDispatchData,
  GatewayMessageDeleteDispatchData,
  GatewayMessageUpdateDispatchData,
  GatewayPresenceUpdateDispatchData,
  Snowflake,
} from 'discord-api-types/v10';
import { GatewayCloseCodes, GatewayDispatchEvents, GatewayOpcodes } from 'discord-api-types/v10';

import type { ClientState } from '../types';
import type { APIRelationship } from '../types/user/relationship';
import type { UserSettings } from '../types/user/settings';
import type { Call } from '../types/user/voice';
import { GATEWAY_URL } from '../utils';
import { EventDispatcher } from './EventDispatcher';
import { Heartbeater } from './Heartbeat';
import { IdentifyBuilder } from './IdentifyBuilder';
import { GatewayOpcode } from './Opcodes';
import { ReconnectStrategy } from './ReconnectStrategy';

export { GatewayOpcode };

export type GatewayState = 'disconnected' | 'connecting' | 'connected' | 'resuming';

export interface GatewayEventMap {
  ready: GatewayReadyData;
  messageCreate: GatewayMessageCreateDispatchData;
  messageUpdate: GatewayMessageUpdateDispatchData;
  messageDelete: GatewayMessageDeleteDispatchData;
  guildCreate: GatewayGuildCreateDispatchData;
  guildUpdate: GatewayGuildUpdateDispatchData;
  guildDelete: GatewayGuildDeleteDispatchData;
  channelCreate: GatewayChannelModifyDispatchData;
  channelUpdate: GatewayChannelModifyDispatchData;
  channelDelete: GatewayChannelModifyDispatchData;
  voiceStateUpdate: unknown;
  presenceUpdate: GatewayPresenceUpdateDispatchData;
  relationshipAdd: APIRelationship;
  relationshipRemove: APIRelationship;
  callCreate: Call;
  callUpdate: Call;
  callDelete: Call;
  userSettingsUpdate: UserSettings;
  disconnected: { code: number; reason: string };
  resumed: unknown;
  reconnecting: { delay: number; attempt: number };
  debug: { message: string };
}

export interface GatewayReadyData {
  v: number;
  user: { id: Snowflake; username: string; discriminator: string; avatar: string | null };
  session_id: string;
  resume_gateway_url: string;
  private_channels: unknown[];
  guilds: unknown[];
  relationships?: unknown[];
  user_settings?: unknown;
  users?: unknown[];
  connected_accounts?: unknown[];
  analytics_token?: string;
  auth_session_id_hash?: string;
  country_code?: string;
  sessions?: { status: string }[];
  application?: { id: Snowflake; flags: number };
  geo_ordered_rtc_regions?: string[];
  api_endpoint?: string;
  expt_assignments?: Record<string, unknown>;
  installation?: string;
  auth_token?: string;
}

export interface GatewayOptions {
  token: string;
  intents?: number;
  capabilities?: number;
  identifyBuilder?: IdentifyBuilder;
  clientState?: ClientState;
  transportCompression?: 'zlib-stream' | 'zstd-stream';
}

export class GatewayClient {
  public readonly events = new EventDispatcher<GatewayEventMap>();
  public state: GatewayState = 'disconnected';

  private ws: WebSocket | null = null;
  private token: string;
  private capabilities = 0;
  private sessionId: string | null = null;
  private sequence: number | null = null;
  private resumeUrl: string | null = null;
  private identifyBuilder: IdentifyBuilder;
  private clientState?: ClientState;
  private heartbeater!: Heartbeater;
  private reconnectStrategy: ReconnectStrategy;
  private shouldReconnect = true;
  private transportCompression?: 'zlib-stream' | 'zstd-stream';
  private static readonly MAX_ZLIB_BUFFER = 512 * 1024;
  private chunks: Buffer[] = [];
  private chunksSize = 0;

  constructor(options: GatewayOptions) {
    this.token = options.token;
    this.capabilities = options.capabilities ?? 0;
    this.clientState = options.clientState;
    this.identifyBuilder = options.identifyBuilder ?? new IdentifyBuilder();
    this.reconnectStrategy = new ReconnectStrategy();
    this.transportCompression = options.transportCompression;

    this.heartbeater = new Heartbeater((data) => this.send(data));
  }

  setToken(token: string): void {
    this.token = token;
  }

  private get wsUrl(): string {
    return this.resumeUrl ?? GATEWAY_URL;
  }

  async connect(): Promise<void> {
    if (this.state === 'connected' || this.state === 'connecting') {
      return;
    }

    this.state = 'connecting';
    this.shouldReconnect = true;

    const params = [`v=9`, `encoding=json`];
    if (this.transportCompression) {
      params.push(`compress=${this.transportCompression}`);
    }
    const url = `${this.wsUrl}/?${params.join('&')}`;
    this.ws = new WebSocket(url);

    this.ws.onopen = () => {
      this.events.emit('debug', { message: 'WebSocket opened' });
    };

    this.ws.onmessage = (event: MessageEvent) => {
      this.handleMessage(event.data);
    };

    this.ws.onclose = (event: CloseEvent) => {
      this.handleClose(event.code, event.reason);
    };

    this.ws.onerror = () => {
      this.events.emit('debug', { message: 'WebSocket error' });
    };
  }

  private handleMessage(data: string | ArrayBuffer | Buffer): void {
    if (this.transportCompression === 'zlib-stream' && data instanceof ArrayBuffer) {
      const chunk = Buffer.from(new Uint8Array(data));
      this.chunks.push(chunk);
      this.chunksSize += chunk.length;

      if (this.chunksSize > GatewayClient.MAX_ZLIB_BUFFER) {
        this.chunks = [];
        this.chunksSize = 0;
        this.events.emit('debug', { message: 'Zlib buffer exceeded max size, reset' });
        return;
      }

      const suffix = chunk.subarray(-4);
      if (
        suffix.length === 4 &&
        suffix[0] === 0x00 &&
        suffix[1] === 0x00 &&
        suffix[2] === 0xff &&
        suffix[3] === 0xff
      ) {
        const compressed = Buffer.concat(this.chunks);
        this.chunks = [];
        this.chunksSize = 0;
        try {
          const decompressed = inflateRawSync(compressed);
          this.handleMessage(decompressed.toString('utf-8'));
        } catch {
          return;
        }
      }
      return;
    }

    let text: string;
    if (data instanceof Buffer || data instanceof ArrayBuffer) {
      text = Buffer.from(new Uint8Array(data as ArrayBuffer)).toString('utf-8');
    } else {
      text = data as string;
    }

    let packet: GatewayDispatchPayload;

    try {
      packet = JSON.parse(text) as GatewayDispatchPayload;
    } catch {
      return;
    }

    const { op, d, s, t } = packet as unknown as {
      op: number;
      d: unknown;
      s: number | null;
      t: string | null;
    };

    if (s !== null && s !== undefined) {
      this.sequence = s;
      this.heartbeater.setSequence(s);
    }

    switch (op) {
      case GatewayOpcodes.Hello:
        this.handleHello(d as { heartbeat_interval: number });
        break;

      case GatewayOpcodes.Dispatch:
        this.handleDispatch(t as string, d);
        break;

      case GatewayOpcodes.Heartbeat:
        this.heartbeater.beat();
        break;

      case GatewayOpcodes.HeartbeatAck:
        this.heartbeater.ack(d);
        break;

      case GatewayOpcodes.Reconnect:
        this.handleReconnect();
        break;

      case GatewayOpcodes.InvalidSession:
        this.handleInvalidSession(d as boolean);
        break;
    }
  }

  private handleHello(hello: { heartbeat_interval: number }): void {
    this.heartbeater.setSequence(this.sequence);
    this.heartbeater.start(hello.heartbeat_interval);

    if (this.sessionId && this.sequence) {
      this.resume();
    } else {
      this.identify();
    }
  }

  private identify(): void {
    const payload = this.identifyBuilder.build(this.token);
    this.send(payload);
  }

  private resume(): void {
    this.state = 'resuming';

    const payload = {
      op: GatewayOpcodes.Resume,
      d: {
        token: this.token,
        session_id: this.sessionId,
        seq: this.sequence,
      },
    };

    this.send(payload);
  }

  private handleDispatch(event: string, data: unknown): void {
    switch (event) {
      case GatewayDispatchEvents.Ready: {
        const readyData = data as GatewayReadyData;
        this.sessionId = readyData.session_id;
        this.resumeUrl = readyData.resume_gateway_url;
        this.state = 'connected';
        this.reconnectStrategy.reset();
        this.events.emit('ready', readyData);
        break;
      }

      case 'RESUMED': {
        this.state = 'connected';
        this.reconnectStrategy.reset();
        this.events.emit('resumed', data);
        break;
      }

      default: {
        const eventName = this.camelCaseEvent(event);
        this.events.emit(eventName, data);
        break;
      }
    }
  }

  private handleClose(code: number, reason: string): void {
    this.heartbeater.stop();
    this.state = 'disconnected';
    this.events.emit('disconnected', { code, reason });

    if (code === GatewayCloseCodes.SessionTimedOut || code === 4009) {
      this.sessionId = null;
      this.sequence = null;
    }

    if (code === 4004) {
      this.shouldReconnect = false;
      return;
    }

    if (this.shouldReconnect && this.reconnectStrategy.canRetry()) {
      this.reconnectStrategy.increment();
      const delay = this.reconnectStrategy.delay;
      this.events.emit('reconnecting', { delay, attempt: this.reconnectStrategy.currentAttempt });

      setTimeout(() => {
        this.connect();
      }, delay);
    }
  }

  private handleReconnect(): void {
    this.shouldReconnect = true;
    this.ws?.close();
  }

  private handleInvalidSession(resumable: boolean): void {
    if (!resumable) {
      this.sessionId = null;
      this.sequence = null;
    }

    this.shouldReconnect = true;
    this.ws?.close();
  }

  send(data: unknown): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    }
  }

  updateVoiceState(options: {
    guild_id: Snowflake;
    channel_id: Snowflake | null;
    self_mute: boolean;
    self_deaf: boolean;
  }): void {
    this.send({ op: GatewayOpcodes.VoiceStateUpdate, d: options });
  }

  updatePresence(presence: {
    status: 'online' | 'idle' | 'dnd' | 'invisible';
    since?: number;
    activities?: unknown[];
    afk?: boolean;
  }): void {
    this.send({ op: GatewayOpcodes.PresenceUpdate, d: presence });
  }

  requestGuildMembers(options: {
    guild_id: Snowflake;
    query?: string;
    limit?: number;
    presences?: boolean;
    user_ids?: Snowflake[];
    nonce?: string;
  }): void {
    this.send({ op: GatewayOpcodes.RequestGuildMembers, d: options });
  }

  disconnect(): void {
    this.shouldReconnect = false;
    this.heartbeater.stop();
    this.ws?.close(1000, 'Client disconnect');
    this.ws = null;
    this.state = 'disconnected';
  }

  destroy(): void {
    this.disconnect();
    this.events.removeAllListeners();
  }

  private camelCaseEvent(event: string): string {
    return event.toLowerCase().replace(/_([a-z])/g, (_, char) => char.toUpperCase());
  }
}

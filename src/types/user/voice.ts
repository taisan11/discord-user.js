import type { Snowflake } from 'discord-api-types/v10';

export interface Call {
  channel_id: Snowflake;
  region?: string;
  unavailable?: boolean;
  message_id?: Snowflake;
  ringing?: Snowflake[];
  voice_states?: unknown[];
  embedded_activities?: EmbeddedActivity[];
}

export interface EmbeddedActivity {
  application_id: Snowflake;
  activity: {
    id: string;
    name: string;
    type: number;
  };
  participants: Snowflake[];
}

export interface Stream {
  stream_id: string;
  channel_id: Snowflake;
  guild_id?: Snowflake;
  viewer_ids: Snowflake[];
  owner_id: Snowflake;
  region?: string;
  rtc_server_id?: Snowflake;
  rtc_server_ip?: string;
  rtc_server_port?: number;
  rtc_server_proto?: string;
}

export interface Lobby {
  id: Snowflake;
  type: number;
  region?: string;
  metadata: Record<string, string>;
  capacity: number;
  members: LobbyMember[];
  voice_states?: unknown[];
}

export interface LobbyMember {
  id: Snowflake;
  metadata: Record<string, string>;
  voice_state?: unknown;
}

export interface SoundboardSound {
  name: string;
  sound_id: Snowflake;
  volume: number;
  emoji_id: Snowflake | null;
  emoji_name: string | null;
  guild_id?: Snowflake;
  available: boolean;
  user_id?: Snowflake;
}

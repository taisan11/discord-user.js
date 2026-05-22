import type { Snowflake } from 'discord-api-types/v10';

import { BaseResource } from './BaseResource';

export class VoiceResource extends BaseResource {
  async getRegions(): Promise<{ id: string; name: string; optimal: boolean }[]> {
    return this.rest.get<{ id: string; name: string; optimal: boolean }[]>('/voice/regions');
  }

  async ring(channelId: Snowflake, recipients: Snowflake[]): Promise<void> {
    await this.rest.post(`/channels/${channelId}/call/ring`, {
      body: { recipients },
    });
  }

  async stopRinging(channelId: Snowflake, recipients: Snowflake[]): Promise<void> {
    await this.rest.post(`/channels/${channelId}/call/stop-ringing`, {
      body: { recipients },
    });
  }

  async setChannelStatus(channelId: Snowflake, status: string | null): Promise<void> {
    await this.rest.put(`/channels/${channelId}/voice-status`, {
      body: { status },
    });
  }
}

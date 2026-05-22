import type { APIChannel, APIGuildChannel, APIMessage, Snowflake } from 'discord-api-types/v10';
import { Routes } from 'discord-api-types/v10';

import type { QueryMap } from '../rest';
import { BaseResource } from './BaseResource';

export interface ModifyChannelOptions {
  name?: string;
  topic?: string | null;
  rate_limit_per_user?: number;
  nsfw?: boolean;
  position?: number;
  bitrate?: number;
  user_limit?: number;
  parent_id?: Snowflake | null;
  rtc_region?: string | null;
}

export class ChannelResource extends BaseResource {
  async get(channelId: Snowflake): Promise<APIChannel> {
    return this.rest.get<APIChannel>(Routes.channel(channelId));
  }

  async modify(channelId: Snowflake, options: ModifyChannelOptions): Promise<APIChannel> {
    return this.rest.patch<APIChannel>(Routes.channel(channelId), { body: options });
  }

  async delete(channelId: Snowflake): Promise<void> {
    await this.rest.delete(Routes.channel(channelId));
  }

  async getMessages(channelId: Snowflake, query?: QueryMap): Promise<APIMessage[]> {
    return this.rest.get<APIMessage[]>(Routes.channelMessages(channelId), { query });
  }

  async getMessage(channelId: Snowflake, messageId: Snowflake): Promise<APIMessage> {
    return this.rest.get<APIMessage>(Routes.channelMessage(channelId, messageId));
  }

  async sendMessage(
    channelId: Snowflake,
    options: {
      content?: string;
      nonce?: string | number;
      tts?: boolean;
      embeds?: unknown[];
      components?: unknown[];
      sticker_ids?: Snowflake[];
      attachments?: unknown[];
      flags?: number;
    },
  ): Promise<APIMessage> {
    return this.rest.post<APIMessage>(Routes.channelMessages(channelId), {
      body: options,
    });
  }

  async editMessage(
    channelId: Snowflake,
    messageId: Snowflake,
    options: { content?: string; embeds?: unknown[]; components?: unknown[]; flags?: number },
  ): Promise<APIMessage> {
    return this.rest.patch<APIMessage>(Routes.channelMessage(channelId, messageId), {
      body: options,
    });
  }

  async deleteMessage(channelId: Snowflake, messageId: Snowflake, reason?: string): Promise<void> {
    await this.rest.delete(Routes.channelMessage(channelId, messageId), { reason });
  }

  async bulkDeleteMessages(
    channelId: Snowflake,
    messageIds: Snowflake[],
    reason?: string,
  ): Promise<void> {
    await this.rest.post(Routes.channelBulkDelete(channelId), {
      body: { messages: messageIds },
      reason,
    });
  }

  async triggerTyping(channelId: Snowflake): Promise<void> {
    await this.rest.post(Routes.channelTyping(channelId));
  }

  async getPins(channelId: Snowflake): Promise<APIMessage[]> {
    return this.rest.get<APIMessage[]>(Routes.channelPins(channelId));
  }

  async pinMessage(channelId: Snowflake, messageId: Snowflake, reason?: string): Promise<void> {
    await this.rest.put(Routes.channelPin(channelId, messageId), { reason });
  }

  async unpinMessage(channelId: Snowflake, messageId: Snowflake, reason?: string): Promise<void> {
    await this.rest.delete(Routes.channelPin(channelId, messageId), { reason });
  }

  async addMember(channelId: Snowflake, userId: Snowflake): Promise<void> {
    await this.rest.put(`/channels/${channelId}/members/${userId}`);
  }

  async removeMember(channelId: Snowflake, userId: Snowflake): Promise<void> {
    await this.rest.delete(`/channels/${channelId}/members/${userId}`);
  }

  async followAnnouncementChannel(
    channelId: Snowflake,
    webhookChannelId: Snowflake,
  ): Promise<{ channel_id: Snowflake }> {
    return this.rest.post<{ channel_id: Snowflake }>(Routes.channelFollowers(channelId), {
      body: { webhook_channel_id: webhookChannelId },
    });
  }

  async getGuildChannels(guildId: Snowflake): Promise<APIGuildChannel[]> {
    return this.rest.get<APIGuildChannel[]>(Routes.guildChannels(guildId));
  }

  async createThread(
    channelId: Snowflake,
    options: {
      name: string;
      message_id?: Snowflake;
      auto_archive_duration?: number;
      type?: number;
      reason?: string;
    },
  ): Promise<APIMessage> {
    const { reason, ...body } = options;
    return this.rest.post<APIMessage>(Routes.threads(channelId), {
      body,
      reason,
    });
  }

  async joinThread(channelId: Snowflake): Promise<void> {
    await this.rest.put(Routes.threadMembers(channelId));
  }

  async leaveThread(channelId: Snowflake): Promise<void> {
    await this.rest.delete(Routes.threadMembers(channelId));
  }
}

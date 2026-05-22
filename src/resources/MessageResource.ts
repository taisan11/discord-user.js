import type { APIMessage, Snowflake } from 'discord-api-types/v10';
import { Routes } from 'discord-api-types/v10';

import type { QueryMap } from '../rest';
import { BaseResource } from './BaseResource';

export interface CreateMessageOptions {
  content?: string;
  nonce?: string | number;
  tts?: boolean;
  embeds?: unknown[];
  allowed_mentions?: {
    parse?: string[];
    roles?: Snowflake[];
    users?: Snowflake[];
    replied_user?: boolean;
  };
  message_reference?: {
    message_id: Snowflake;
    channel_id?: Snowflake;
    guild_id?: Snowflake;
    fail_if_not_exists?: boolean;
  };
  components?: unknown[];
  sticker_ids?: Snowflake[];
  attachments?: unknown[];
  flags?: number;
  poll?: {
    question: string;
    answers: { poll_media: { text: string; emoji?: string } }[];
    duration?: number;
    allow_multiselect?: boolean;
    layout_type?: number;
  };
}

export interface EditMessageOptions {
  content?: string | null;
  embeds?: unknown[] | null;
  flags?: number | null;
  components?: unknown[] | null;
  attachments?: unknown[];
}

export class MessageResource extends BaseResource {
  async get(channelId: Snowflake, messageId: Snowflake): Promise<APIMessage> {
    return this.rest.get<APIMessage>(Routes.channelMessage(channelId, messageId));
  }

  async list(channelId: Snowflake, query?: QueryMap): Promise<APIMessage[]> {
    return this.rest.get<APIMessage[]>(Routes.channelMessages(channelId), { query });
  }

  async create(channelId: Snowflake, options: CreateMessageOptions): Promise<APIMessage> {
    return this.rest.post<APIMessage>(Routes.channelMessages(channelId), {
      body: options,
    });
  }

  async edit(
    channelId: Snowflake,
    messageId: Snowflake,
    options: EditMessageOptions,
  ): Promise<APIMessage> {
    return this.rest.patch<APIMessage>(Routes.channelMessage(channelId, messageId), {
      body: options,
    });
  }

  async delete(channelId: Snowflake, messageId: Snowflake): Promise<void> {
    await this.rest.delete(Routes.channelMessage(channelId, messageId));
  }

  async crosspost(channelId: Snowflake, messageId: Snowflake): Promise<APIMessage> {
    return this.rest.post<APIMessage>(Routes.channelMessageCrosspost(channelId, messageId));
  }

  async bulkDelete(channelId: Snowflake, messageIds: Snowflake[]): Promise<void> {
    await this.rest.post(Routes.channelBulkDelete(channelId), {
      body: { messages: messageIds },
    });
  }

  async createReaction(channelId: Snowflake, messageId: Snowflake, emoji: string): Promise<void> {
    await this.rest.put(Routes.channelMessageOwnReaction(channelId, messageId, emoji));
  }

  async deleteOwnReaction(
    channelId: Snowflake,
    messageId: Snowflake,
    emoji: string,
  ): Promise<void> {
    await this.rest.delete(Routes.channelMessageOwnReaction(channelId, messageId, emoji));
  }

  async deleteUserReaction(
    channelId: Snowflake,
    messageId: Snowflake,
    emoji: string,
    userId: Snowflake,
  ): Promise<void> {
    await this.rest.delete(Routes.channelMessageUserReaction(channelId, messageId, emoji, userId));
  }

  async getReactions(
    channelId: Snowflake,
    messageId: Snowflake,
    emoji: string,
    query?: { after?: Snowflake; limit?: number },
  ): Promise<{ id: Snowflake; username: string }[]> {
    return this.rest.get<{ id: Snowflake; username: string }[]>(
      Routes.channelMessageUserReaction(channelId, messageId, emoji, '@me'),
      { query },
    );
  }

  async deleteAllReactions(channelId: Snowflake, messageId: Snowflake): Promise<void> {
    await this.rest.delete(Routes.channelMessageAllReactions(channelId, messageId));
  }

  async deleteReactionsEmoji(
    channelId: Snowflake,
    messageId: Snowflake,
    emoji: string,
  ): Promise<void> {
    await this.rest.delete(`${Routes.channelMessageAllReactions(channelId, messageId)}/${emoji}`);
  }
}

import type {
  APIGuild,
  APIGuildChannel,
  APIGuildMember,
  APIRole,
  Snowflake,
} from 'discord-api-types/v10';
import { Routes } from 'discord-api-types/v10';

import type { QueryMap } from '../rest';
import { BaseResource } from './BaseResource';

export interface GuildSearchResult {
  id: Snowflake;
  name: string;
  icon: string | null;
  member_count: number;
}

export class GuildResource extends BaseResource {
  async get(guildId: Snowflake, withCounts?: boolean): Promise<APIGuild> {
    return this.rest.get<APIGuild>(Routes.guild(guildId), {
      query: withCounts ? { with_counts: true } : undefined,
    });
  }

  async getPreview(guildId: Snowflake): Promise<APIGuild> {
    return this.rest.get<APIGuild>(Routes.guildPreview(guildId));
  }

  async modify(guildId: Snowflake, options: Partial<APIGuild>): Promise<APIGuild> {
    return this.rest.patch<APIGuild>(Routes.guild(guildId), { body: options });
  }

  async getChannels(guildId: Snowflake): Promise<APIGuildChannel[]> {
    return this.rest.get<APIGuildChannel[]>(Routes.guildChannels(guildId));
  }

  async getMembers(guildId: Snowflake, query?: QueryMap): Promise<APIGuildMember[]> {
    return this.rest.get<APIGuildMember[]>(Routes.guildMembers(guildId), { query });
  }

  async getMember(guildId: Snowflake, userId: Snowflake): Promise<APIGuildMember> {
    return this.rest.get<APIGuildMember>(Routes.guildMember(guildId, userId));
  }

  async removeMember(guildId: Snowflake, userId: Snowflake, reason?: string): Promise<void> {
    await this.rest.delete(Routes.guildMember(guildId, userId), { reason });
  }

  async searchMembers(
    guildId: Snowflake,
    query: string,
    limit?: number,
  ): Promise<APIGuildMember[]> {
    return this.rest.get<APIGuildMember[]>(Routes.guildMembersSearch(guildId), {
      query: { query, limit },
    });
  }

  async getRoles(guildId: Snowflake): Promise<APIRole[]> {
    return this.rest.get<APIRole[]>(Routes.guildRoles(guildId));
  }

  async getBans(
    guildId: Snowflake,
  ): Promise<{ user: { id: Snowflake; username: string }; reason?: string }[]> {
    return this.rest.get<{ user: { id: Snowflake; username: string }; reason?: string }[]>(
      Routes.guildBans(guildId),
    );
  }

  async getBan(
    guildId: Snowflake,
    userId: Snowflake,
  ): Promise<{ user: { id: Snowflake; username: string }; reason?: string }> {
    return this.rest.get<{ user: { id: Snowflake; username: string }; reason?: string }>(
      Routes.guildBan(guildId, userId),
    );
  }

  async createBan(
    guildId: Snowflake,
    userId: Snowflake,
    options?: { delete_message_seconds?: number; reason?: string },
  ): Promise<void> {
    const { reason, ...body } = options ?? {};
    await this.rest.put(Routes.guildBan(guildId, userId), { body, reason });
  }

  async removeBan(guildId: Snowflake, userId: Snowflake, reason?: string): Promise<void> {
    await this.rest.delete(Routes.guildBan(guildId, userId), { reason });
  }

  async getVoiceRegions(guildId: Snowflake): Promise<{ id: string; name: string }[]> {
    return this.rest.get<{ id: string; name: string }[]>(Routes.guildVoiceRegions(guildId));
  }

  async getInvites(
    guildId: Snowflake,
  ): Promise<{ code: string; uses: number; max_uses: number }[]> {
    return this.rest.get<{ code: string; uses: number; max_uses: number }[]>(
      Routes.guildInvites(guildId),
    );
  }

  async getWidget(guildId: Snowflake): Promise<{ id: Snowflake; name: string }> {
    return this.rest.get<{ id: Snowflake; name: string }>(`/guilds/${guildId}/widget`);
  }

  async getVanityURL(guildId: Snowflake): Promise<{ code: string | null }> {
    return this.rest.get<{ code: string | null }>(Routes.guildVanityUrl(guildId));
  }
}

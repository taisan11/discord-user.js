import type { APIUser, Snowflake } from 'discord-api-types/v10';

import type { QueryMap } from '../rest';
import { UserRoutes } from '../types/user/rest';
import { BaseResource } from './BaseResource';

export interface ModifyCurrentUserOptions {
  username?: string;
  avatar?: string | null;
  banner?: string | null;
  bio?: string;
  accent_color?: number | null;
  pronouns?: string;
}

export interface GetUserGuildsQuery {
  before?: Snowflake;
  after?: Snowflake;
  limit?: number;
  with_counts?: boolean;
}

export interface UserGuild {
  id: Snowflake;
  name: string;
  icon: string | null;
  owner: boolean;
  permissions: string;
  features: string[];
  approximate_member_count?: number;
  approximate_presence_count?: number;
}

export class UserResource extends BaseResource {
  async getCurrentUser(): Promise<APIUser> {
    return this.rest.get<APIUser>(UserRoutes.currentUser());
  }

  async getUser(userId: Snowflake): Promise<APIUser> {
    return this.rest.get<APIUser>(UserRoutes.user(userId));
  }

  async modifyCurrentUser(options: ModifyCurrentUserOptions): Promise<APIUser> {
    return this.rest.patch<APIUser>(UserRoutes.currentUser(), { body: options });
  }

  async getGuilds(query?: QueryMap): Promise<UserGuild[]> {
    return this.rest.get<UserGuild[]>(UserRoutes.currentUser() + '/guilds', { query });
  }

  async leaveGuild(guildId: Snowflake): Promise<void> {
    await this.rest.delete(`${UserRoutes.currentUser()}/guilds/${guildId}`);
  }

  async createDM(recipientId: Snowflake): Promise<{ id: Snowflake }> {
    return this.rest.post<{ id: Snowflake }>(`${UserRoutes.currentUser()}/channels`, {
      body: { recipient_id: recipientId },
    });
  }

  async createGroupDM(userIds: Snowflake[]): Promise<{ id: Snowflake }> {
    return this.rest.post<{ id: Snowflake }>(`${UserRoutes.currentUser()}/channels`, {
      body: { recipients: userIds },
    });
  }

  async getConnections(): Promise<unknown[]> {
    return this.rest.get<unknown[]>(`${UserRoutes.currentUser()}/connections`);
  }

  async deleteUser(password: string): Promise<void> {
    await this.rest.delete(UserRoutes.userDelete(), { body: { password } });
  }

  async disableUser(): Promise<void> {
    await this.rest.post(UserRoutes.userDisable());
  }

  async verifyCaptcha(captchaKey: string): Promise<void> {
    await this.rest.post(UserRoutes.userCaptcha(), {
      body: { captcha_key: captchaKey },
    });
  }

  async getNotes(userId: Snowflake): Promise<string> {
    const res = await this.rest.get<{ note: string }>(UserRoutes.notes(userId));
    return res.note;
  }

  async setNotes(userId: Snowflake, note: string): Promise<void> {
    await this.rest.put(UserRoutes.notes(userId), { body: { note } });
  }

  async migrateUsername(): Promise<APIUser> {
    return this.rest.post<APIUser>(UserRoutes.userPomelo());
  }

  async getUsernameSuggestions(): Promise<{ username: string }> {
    return this.rest.get<{ username: string }>(UserRoutes.usernameSuggestions(true));
  }

  async checkUsername(username: string): Promise<{ taken?: boolean }> {
    return this.rest.post<{ taken?: boolean }>(UserRoutes.usernameAttempt(true), {
      body: { username },
    });
  }
}

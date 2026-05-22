import type { Snowflake } from 'discord-api-types/v10';

import type {
  APIFriendSuggestion,
  APIGameRelationship,
  APIRelationship,
} from '../types/user/relationship';
import { UserRoutes } from '../types/user/rest';
import { BaseResource } from './BaseResource';

export class RelationshipResource extends BaseResource {
  async list(): Promise<APIRelationship[]> {
    return this.rest.get<APIRelationship[]>(UserRoutes.relationships());
  }

  async add(userId: Snowflake): Promise<APIRelationship> {
    return this.rest.put<APIRelationship>(UserRoutes.relationships(userId));
  }

  async remove(userId: Snowflake): Promise<void> {
    await this.rest.delete(UserRoutes.relationships(userId));
  }

  async modify(userId: Snowflake, nickname?: string | null): Promise<void> {
    await this.rest.patch(UserRoutes.relationships(userId), {
      body: { nickname },
    });
  }

  async sendFriendRequest(username: string, discriminator?: string): Promise<APIRelationship> {
    return this.rest.post<APIRelationship>(UserRoutes.relationships(), {
      body: { username, discriminator },
    });
  }

  async acceptIncoming(userId: Snowflake): Promise<APIRelationship> {
    return this.rest.put<APIRelationship>(UserRoutes.relationships(userId));
  }

  async ignore(userId: Snowflake): Promise<void> {
    await this.rest.put(UserRoutes.relationshipsIgnore(userId));
  }

  async unignore(userId: Snowflake): Promise<void> {
    await this.rest.delete(UserRoutes.relationshipsIgnore(userId));
  }

  async bulkRemove(options: {
    incoming_requests?: Snowflake[];
    outgoing_requests?: Snowflake[];
    spam_requests?: Snowflake[];
    ignored_users?: Snowflake[];
  }): Promise<void> {
    await this.rest.delete(UserRoutes.relationships(), { body: options });
  }

  async listGame(): Promise<APIGameRelationship[]> {
    return this.rest.get<APIGameRelationship[]>(UserRoutes.gameRelationships());
  }

  async sendGameFriendRequest(userId: Snowflake, applicationId?: Snowflake): Promise<void> {
    if (applicationId) {
      await this.rest.put(UserRoutes.gameRelationshipsApp(userId, applicationId));
    } else {
      await this.rest.put(UserRoutes.gameRelationships(userId));
    }
  }

  async getFriendSuggestions(): Promise<APIFriendSuggestion[]> {
    return this.rest.get<APIFriendSuggestion[]>(UserRoutes.friendSuggestions());
  }

  async dismissFriendSuggestion(userId: Snowflake): Promise<void> {
    await this.rest.delete(UserRoutes.friendSuggestions(userId));
  }
}

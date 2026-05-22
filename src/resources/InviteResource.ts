import type { APIInvite, Snowflake } from 'discord-api-types/v10';
import { Routes } from 'discord-api-types/v10';

import { BaseResource } from './BaseResource';

export class InviteResource extends BaseResource {
  async get(
    inviteCode: string,
    query?: {
      with_counts?: boolean;
      with_expiration?: boolean;
      guild_scheduled_event_id?: Snowflake;
    },
  ): Promise<APIInvite> {
    return this.rest.get<APIInvite>(Routes.invite(inviteCode), { query });
  }

  async delete(inviteCode: string, reason?: string): Promise<APIInvite> {
    return this.rest.delete<APIInvite>(Routes.invite(inviteCode), { reason });
  }
}

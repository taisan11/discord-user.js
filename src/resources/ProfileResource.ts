import type { Snowflake } from 'discord-api-types/v10';

import type { GameWidget, ProfileMetadata, UserProfile } from '../types/user/profile';
import { UserRoutes } from '../types/user/rest';
import { BaseResource } from './BaseResource';

export interface ModifyProfileOptions {
  bio?: string;
  accent_color?: number | null;
  banner?: string | null;
  pronouns?: string;
  profile_effect_id?: Snowflake | null;
  theme_colors?: [number, number] | null;
}

export class ProfileResource extends BaseResource {
  async get(userId?: Snowflake): Promise<UserProfile> {
    return this.rest.get<UserProfile>(UserRoutes.userProfile(userId));
  }

  async updateMyProfile(options: ModifyProfileOptions): Promise<UserProfile> {
    return this.rest.patch<UserProfile>(UserRoutes.userProfile(), { body: options });
  }

  async updateProfile(userId: Snowflake, options: ModifyProfileOptions): Promise<UserProfile> {
    return this.rest.patch<UserProfile>(UserRoutes.userProfile(userId), {
      body: options,
    });
  }

  async getMetadata(): Promise<ProfileMetadata> {
    return this.rest.get<ProfileMetadata>(UserRoutes.userProfileMetadata());
  }

  async updateMetadata(metadata: ProfileMetadata): Promise<void> {
    await this.rest.patch(UserRoutes.userProfileMetadata(), { body: metadata });
  }

  async getGameWidgets(): Promise<GameWidget[]> {
    return this.rest.get<GameWidget[]>(UserRoutes.userProfileGameWidgets());
  }

  async setGameWidgets(widgets: GameWidget[]): Promise<void> {
    await this.rest.put(UserRoutes.userProfileGameWidgets(), { body: { widgets } });
  }

  async deleteGameWidgets(): Promise<void> {
    await this.rest.delete(UserRoutes.userProfileGameWidgets());
  }
}

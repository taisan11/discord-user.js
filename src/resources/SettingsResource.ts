import type { Snowflake } from 'discord-api-types/v10';

import { UserRoutes } from '../types/user/rest';
import type {
  AudioSettings,
  Consents,
  EmailSettings,
  NotificationSettings,
  NotificationSnapshot,
  UserGuildSettings,
  UserSettings,
} from '../types/user/settings';
import { BaseResource } from './BaseResource';

export class SettingsResource extends BaseResource {
  async get(): Promise<UserSettings> {
    return this.rest.get<UserSettings>(UserRoutes.settings());
  }

  async update(settings: Partial<UserSettings>): Promise<UserSettings> {
    return this.rest.patch<UserSettings>(UserRoutes.settings(), { body: settings });
  }

  async getConsent(): Promise<Consents> {
    return this.rest.get<Consents>(UserRoutes.consent());
  }

  async updateConsent(consent: Consents): Promise<void> {
    await this.rest.post(UserRoutes.consent(), { body: consent });
  }

  async getEmailSettings(): Promise<EmailSettings> {
    return this.rest.get<EmailSettings>(UserRoutes.emailSettings());
  }

  async updateEmailSettings(settings: Partial<EmailSettings>): Promise<void> {
    await this.rest.patch(UserRoutes.emailSettings(), { body: settings });
  }

  async updateNotificationSettings(settings: Partial<NotificationSettings>): Promise<void> {
    await this.rest.patch(UserRoutes.notificationSettings(), { body: settings });
  }

  async getNotificationSnapshots(): Promise<NotificationSnapshot[]> {
    return this.rest.get<NotificationSnapshot[]>(UserRoutes.notificationSnapshots());
  }

  async createNotificationSnapshot(): Promise<NotificationSnapshot> {
    return this.rest.post<NotificationSnapshot>(UserRoutes.notificationSnapshots());
  }

  async restoreNotificationSnapshot(id: Snowflake): Promise<void> {
    await this.rest.post(UserRoutes.notificationSnapshotRestore(id));
  }

  async deleteNotificationSnapshot(id: Snowflake): Promise<void> {
    await this.rest.delete(UserRoutes.notificationSnapshots(id));
  }

  async getGuildSettings(guildId: Snowflake): Promise<UserGuildSettings> {
    return this.rest.get<UserGuildSettings>(UserRoutes.guildSettings(guildId));
  }

  async updateGuildSettings(
    guildId: Snowflake,
    settings: Partial<UserGuildSettings>,
  ): Promise<void> {
    await this.rest.patch(UserRoutes.guildSettings(guildId), { body: settings });
  }

  async bulkUpdateGuildSettings(
    settings: Record<Snowflake, Partial<UserGuildSettings>>,
  ): Promise<void> {
    await this.rest.patch(UserRoutes.guildSettingsBulk(), { body: settings });
  }

  async updateAudioSettings(
    context: string,
    userId: Snowflake,
    settings: Partial<AudioSettings>,
  ): Promise<void> {
    await this.rest.patch(UserRoutes.audioSettings(context, userId), {
      body: settings,
    });
  }
}

import type {
  APIConnection,
  ConsoleDevice,
  ConnectionType,
  LinkedConnection,
  Subreddit,
} from '../types/user/connection';
import { UserRoutes } from '../types/user/rest';
import { BaseResource } from './BaseResource';

export class ConnectionResource extends BaseResource {
  async list(): Promise<APIConnection[]> {
    return this.rest.get<APIConnection[]>(UserRoutes.connections());
  }

  async update(
    type: ConnectionType,
    id: string,
    options: {
      visibility?: number;
      friend_sync?: boolean;
      show_activity?: boolean;
      two_way_link?: boolean;
    },
  ): Promise<APIConnection> {
    return this.rest.patch<APIConnection>(UserRoutes.connections(type, id), {
      body: options,
    });
  }

  async remove(type: ConnectionType, id: string): Promise<void> {
    await this.rest.delete(UserRoutes.connections(type, id));
  }

  async getAccessToken(type: ConnectionType, id: string): Promise<{ access_token: string }> {
    return this.rest.get<{ access_token: string }>(
      `${UserRoutes.connections(type, id)}/access-token`,
    );
  }

  async refresh(type: ConnectionType, id: string): Promise<void> {
    await this.rest.post(`${UserRoutes.connections(type, id)}/refresh`);
  }

  async getSubreddits(type: ConnectionType, id: string): Promise<Subreddit[]> {
    return this.rest.get<Subreddit[]>(`${UserRoutes.connections(type, id)}/subreddits`);
  }

  async listLinkedConnections(): Promise<LinkedConnection[]> {
    return this.rest.get<LinkedConnection[]>(UserRoutes.linkedConnections());
  }

  async listConsoleDevices(type: string): Promise<ConsoleDevice[]> {
    return this.rest.get<ConsoleDevice[]>(UserRoutes.consolesDevices(type));
  }

  async sendConsoleCommand(
    type: string,
    deviceId: string,
    command: Record<string, unknown>,
  ): Promise<{ command_id: string }> {
    return this.rest.post<{ command_id: string }>(
      UserRoutes.consolesDeviceCommands(type, deviceId),
      { body: command },
    );
  }

  async cancelConsoleCommand(type: string, deviceId: string, commandId: string): Promise<void> {
    await this.rest.delete(UserRoutes.consolesDeviceCommands(type, deviceId) + `/${commandId}`);
  }
}

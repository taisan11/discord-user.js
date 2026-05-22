import type { Snowflake } from 'discord-api-types/v10';

export interface SafetyHub {
  classifications: Classification[];
  guild_classifications: GuildClassification[];
  account_standing: AccountStanding;
  is_dsa_eligible: boolean;
  is_appeal_eligible: boolean;
  username?: string;
  appeal_eligibility?: Record<string, boolean>;
}

export interface AccountStanding {
  state: AccountStandingState;
}

export enum AccountStandingState {
  AllGood = 100,
  Limited = 200,
  VeryLimited = 300,
  AtRisk = 400,
  Suspended = 500,
}

export interface Classification {
  id: Snowflake;
  classification_type: string;
  description: ClassificationDescription[];
  actions: ClassificationAction[];
  flagged_content?: FlaggedContent[];
  appeal_status?: AppealStatus;
  created_at: string;
  updated_at: string;
}

export interface ClassificationDescription {
  title: string;
  description: string;
}

export interface ClassificationAction {
  id: Snowflake;
  action_type: string;
  descriptions: string[];
}

export interface FlaggedContent {
  type: 'message' | 'attachment';
  id: Snowflake;
  content?: string;
  attachments?: string[];
}

export interface AppealStatus {
  status: AppealState;
  created_at?: string;
  updated_at?: string;
}

export enum AppealState {
  Pending = 'pending',
  Approved = 'approved',
  Denied = 'denied',
}

export interface GuildClassification {
  guild_id: Snowflake;
  classification_type: string;
  description: ClassificationDescription[];
  actions: ClassificationAction[];
}

export interface FamilyCenter {
  linked_users: LinkedUser[];
  teen_audit_log?: TeenAuditLog;
  users: Record<Snowflake, { username: string; avatar: string | null }>;
}

export interface LinkedUser {
  created_at: string;
  updated_at: string;
  link_status: LinkStatus;
  link_type: LinkType;
  requestor_id: Snowflake;
  user_id: Snowflake;
}

export enum LinkStatus {
  Pending = 'pending',
  Active = 'active',
  Removed = 'removed',
}

export enum LinkType {
  Parent = 0,
  Teen = 1,
  Guardian = 2,
}

export interface TeenAuditLog {
  teen_user_id: Snowflake;
  range_start_id: Snowflake;
  actions: AuditLogAction[];
  users: Record<Snowflake, { username: string; avatar: string | null }>;
  guilds: Record<Snowflake, { name: string; icon: string | null }>;
  totals: {
    total_actions: number;
    total_added_friends: number;
    total_joined_servers: number;
    total_joined_voice: number;
    total_dms_sent: number;
    total_messages_sent: number;
  };
}

export interface AuditLogAction {
  id: Snowflake;
  type: AuditLogActionType;
  target_id: Snowflake;
  guild_id?: Snowflake;
  channel_id?: Snowflake;
  created_at: string;
  metadata?: Record<string, unknown>;
}

export enum AuditLogActionType {
  MessageSent = 0,
  ChannelJoined = 1,
  VoiceChannelJoined = 2,
  FriendAdded = 3,
  GuildJoined = 4,
}

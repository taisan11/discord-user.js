import type { APIUser, Snowflake } from 'discord-api-types/v10';

export enum RelationshipType {
  None = 0,
  Friend = 1,
  Blocked = 2,
  IncomingRequest = 3,
  OutgoingRequest = 4,
  Implicit = 5,
}

export interface APIRelationship {
  id: Snowflake;
  type: RelationshipType;
  user: APIUser;
  nickname?: string | null;
  is_spam_request?: boolean;
  since?: string;
  stranger_request?: boolean;
  user_ignored?: boolean;
}

export interface APIGameRelationship {
  user: APIUser;
  application?: {
    id: Snowflake;
    name: string;
    icon?: string | null;
  };
}

export interface APIFriendSuggestion {
  suggested_user: APIUser;
  reasons: {
    type: string;
    details?: string;
  }[];
  from_suggested_user_contacts?: boolean;
}

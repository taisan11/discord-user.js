import type { Snowflake } from 'discord-api-types/v10';

import type { Fingerprint, ISO8601, Token } from '../util';

export type AuthenticatorType = 'totp' | 'sms' | 'backup' | 'webauthn';

export type LoginSource =
  | 'gift'
  | 'guild_template'
  | 'guild_invite'
  | 'dm_invite'
  | 'friend_invite'
  | 'role_subscription'
  | 'role_subscription_setting';

export type LoginRequiredAction = 'update_password';

export type PasswordResetMethod = 'password_reset' | 'one_time_login';

export interface LoginSettings {
  locale: string;
  theme: string;
}

export interface AuthLoginResponse {
  user_id: Snowflake;
  token?: Token;
  user_settings?: LoginSettings;
  required_actions?: LoginRequiredAction[];
  ticket?: string;
  login_instance_id?: string;
  mfa?: boolean;
  totp?: boolean;
  sms?: boolean;
  backup?: boolean;
  webauthn?: string | null;
}

export interface AuthMFALoginResponse {
  token: Token;
  user_settings: LoginSettings;
}

export interface SuspendedUserResponse {
  user_id?: Snowflake;
  suspended_user_token: Token;
}

export interface PasswordlessStartResponse {
  ticket: string;
  challenge: string;
}

export interface PasswordlessFinishResponse {
  user_id: Snowflake;
  token: Token;
  user_settings: LoginSettings;
  required_actions?: LoginRequiredAction[];
}

export interface AuthRegisterResponse {
  token: Token;
  show_verification_form?: boolean;
}

export interface LocationMetadataResponse {
  country_code: string;
  consent_required: boolean;
  promotional_email_opt_in: PromotionalEmailMetadata;
}

export interface PromotionalEmailMetadata {
  required: boolean;
  pre_checked: boolean;
}

export interface PasswordStrengthResponse {
  valid: boolean;
  password_strength: number;
}

export interface UsernameSuggestionResponse {
  username: string;
}

export interface UsernameEligibilityResponse {
  taken?: boolean;
}

export interface ForgotPasswordResponse {
  method: PasswordResetMethod;
}

export interface ResetPasswordResponse {
  token?: Token;
  user_id?: Snowflake;
  ticket?: string;
  mfa?: boolean;
  totp?: boolean;
  sms?: boolean;
  backup?: boolean;
  webauthn?: string | null;
}

export interface OneTimeLoginResponse {
  token: Token;
}

export interface AuthSession {
  id_hash: string;
  approx_last_used_time: ISO8601;
  client_info: AuthSessionClientInfo;
}

export interface AuthSessionClientInfo {
  os: string | null;
  platform: string | null;
  location: string | null;
}

export interface GetAuthSessionsResponse {
  user_sessions: AuthSession[];
}

export interface HandoffCreateResponse {
  handoff_token: string;
}

export interface HandoffExchangeResponse {
  token: Token;
  user: { id: Snowflake; username: string; discriminator: string; avatar: string | null };
}

export interface RecoveryStartResponse {
  token: string;
}

export interface RecoveryFinishResponse {
  token: Token;
}

export interface RegisterJSONBody {
  username?: string;
  global_name?: string | null;
  email?: string;
  phone_token?: string;
  password?: string;
  date_of_birth?: string;
  fingerprint?: Fingerprint;
  invite?: string | null;
  gift_code_sku_id?: string;
  consent?: boolean;
  promotional_email_opt_in?: boolean;
}

export interface LoginJSONBody {
  login: string;
  password: string;
  undelete?: boolean;
  login_source?: LoginSource | null;
  gift_code_sku_id?: string;
  fingerprint?: Fingerprint;
}

export interface MFALoginJSONBody {
  ticket: string;
  code: string;
  login_source?: LoginSource | null;
  gift_code_sku_id?: string;
  login_instance_id?: string;
}

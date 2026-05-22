import type { Snowflake } from 'discord-api-types/v10';

export interface PremiumSubscription {
  id: Snowflake;
  type: PremiumSubscriptionType;
  status: SubscriptionStatus;
  current_period_start: string;
  current_period_end: string;
  canceled_at?: string | null;
  ended_at?: string | null;
  trial_start?: string | null;
  trial_end?: string | null;
}

export enum PremiumSubscriptionType {
  Nitro = 1,
  NitroClassic = 2,
  NitroBasic = 3,
}

export enum SubscriptionStatus {
  Active = 1,
  PastDue = 2,
  Canceled = 3,
  Ended = 4,
  Incomplete = 5,
}

export interface PaymentSource {
  id: Snowflake;
  type: PaymentSourceType;
  invalid: boolean;
  billing_address: BillingAddress;
  default: boolean;
}

export type PaymentSourceType = 'credit' | 'paypal' | 'venmo';

export interface BillingAddress {
  name: string;
  line_1: string;
  line_2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface GiftCode {
  code: string;
  sku_id: Snowflake;
  application_id: Snowflake;
  user_id?: Snowflake;
  starts_at?: string;
  expires_at?: string;
  redeemed: boolean;
  revoked: boolean;
}

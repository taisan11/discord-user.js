import type { Snowflake } from 'discord-api-types/v10';

import type { GiftCode, PaymentSource, PremiumSubscription } from '../types/user/billing';
import { UserRoutes } from '../types/user/rest';
import { BaseResource } from './BaseResource';

export class BillingResource extends BaseResource {
  async getSubscriptions(): Promise<PremiumSubscription[]> {
    return this.rest.get<PremiumSubscription[]>(UserRoutes.billingSubscriptions());
  }

  async createSubscription(plan: {
    sku_id: Snowflake;
    payment_source_id?: Snowflake;
  }): Promise<PremiumSubscription> {
    return this.rest.post<PremiumSubscription>(UserRoutes.billingSubscriptions(), {
      body: plan,
    });
  }

  async getSubscription(id: Snowflake): Promise<PremiumSubscription> {
    return this.rest.get<PremiumSubscription>(UserRoutes.billingSubscriptions(id));
  }

  async updateSubscription(
    id: Snowflake,
    options: { payment_source_id?: Snowflake },
  ): Promise<PremiumSubscription> {
    return this.rest.patch<PremiumSubscription>(UserRoutes.billingSubscriptions(id), {
      body: options,
    });
  }

  async cancelSubscription(id: Snowflake): Promise<void> {
    await this.rest.delete(UserRoutes.billingSubscriptions(id));
  }

  async getPaymentSources(): Promise<PaymentSource[]> {
    return this.rest.get<PaymentSource[]>(UserRoutes.billingPaymentSources());
  }

  async addPaymentSource(source: {
    type: string;
    token: string;
    billing_address?: Record<string, string>;
  }): Promise<PaymentSource> {
    return this.rest.post<PaymentSource>(UserRoutes.billingPaymentSources(), {
      body: source,
    });
  }

  async removePaymentSource(id: Snowflake): Promise<void> {
    await this.rest.delete(UserRoutes.billingPaymentSources(id));
  }

  async getCountryCode(): Promise<{ country_code: string }> {
    return this.rest.get<{ country_code: string }>(UserRoutes.billingCountryCode());
  }

  async redeemGiftCode(code: string, channelId?: Snowflake): Promise<PremiumSubscription> {
    return this.rest.post<PremiumSubscription>(UserRoutes.entitlementsGifts(code), {
      body: { channel_id: channelId },
    });
  }

  async getGifts(): Promise<GiftCode[]> {
    return this.rest.get<GiftCode[]>(UserRoutes.entitlementsGifts());
  }
}

import { UserRoutes } from '../types/user/rest';
import type { FamilyCenter, SafetyHub } from '../types/user/safety';
import { BaseResource } from './BaseResource';

export class SafetyHubResource extends BaseResource {
  async getMySafetyHub(): Promise<SafetyHub> {
    return this.rest.get<SafetyHub>(UserRoutes.safetyHub());
  }

  async getSuspendedSafetyHub(suspendedToken: string): Promise<SafetyHub> {
    return this.rest.post<SafetyHub>(UserRoutes.safetyHubSuspended(), {
      body: { token: suspendedToken },
    });
  }

  async requestReview(classificationId: string): Promise<void> {
    await this.rest.put(UserRoutes.safetyReviewRequest(classificationId));
  }

  async requestSuspendedReview(classificationId: string, suspendedToken: string): Promise<void> {
    await this.rest.put(`${UserRoutes.safetyHubSuspended()}/request-review/${classificationId}`, {
      body: { token: suspendedToken },
    });
  }

  async getFamilyCenter(): Promise<FamilyCenter> {
    return this.rest.get<FamilyCenter>(UserRoutes.familyCenter());
  }

  async getFamilyCenterLinkCode(): Promise<{ code: string }> {
    return this.rest.get<{ code: string }>(UserRoutes.familyCenterLinkCode());
  }

  async getLinkedUsers(): Promise<unknown[]> {
    return this.rest.get<unknown[]>(UserRoutes.linkedUsers());
  }
}

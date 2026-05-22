import type { Fingerprint } from '../types';
import { UserRoutes } from '../types/user/rest';
import { BaseResource } from './BaseResource';

export interface ExperimentAssignment {
  hash: number;
  revision: number;
  bucket: number;
  override?: string;
  population?: number;
  hash_result?: number;
  aa_mode?: boolean;
  holdout_name?: string;
  holdout_revision?: number;
  holdout_bucket?: number;
}

export class ExperimentResource extends BaseResource {
  async getAssignments(): Promise<ExperimentAssignment[][]> {
    return this.rest.get<ExperimentAssignment[][]>(UserRoutes.experiments());
  }

  async getApexAssignments(): Promise<ExperimentAssignment[][]> {
    return this.rest.get<ExperimentAssignment[][]>(UserRoutes.apexExperiments());
  }

  async getApexMetadata(): Promise<Record<string, unknown>> {
    return this.rest.get<Record<string, unknown>>(UserRoutes.apexExperimentsMetadata());
  }

  async createFingerprint(): Promise<Fingerprint> {
    const res = await this.rest.post<{ fingerprint: string }>(UserRoutes.authFingerprint(), {
      auth: false,
    });
    return res.fingerprint as Fingerprint;
  }
}

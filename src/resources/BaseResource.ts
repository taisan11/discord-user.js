import type { RestClient } from '../rest';

export class BaseResource {
  constructor(public readonly rest: RestClient) {}
}

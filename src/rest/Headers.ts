import type { Fingerprint } from '../types';

let cachedPropsJson: string | null = null;
let cachedEncoded: string | null = null;

export interface ClientProperties {
  os: string;
  browser: string;
  device: string;
  system_locale: string;
  browser_user_agent: string;
  browser_version: string;
  os_version: string;
  referrer: string;
  referring_domain: string;
  referrer_current: string;
  referring_domain_current: string;
  release_channel: string;
  client_build_number: number;
  client_event_source: null;
  client_version?: string;
  client_launch_id?: string;
  client_heartbeat_session_id?: string;
  has_client_mods?: boolean;
  launch_signature?: string;
  os_arch?: string;
  app_arch?: string;
  native_build_number?: number;
  installation_id?: string;
}

export function buildSuperProperties(properties?: Partial<ClientProperties>): string {
  const props: ClientProperties = {
    os: 'Mac OS X',
    browser: 'Discord Client',
    device: '',
    system_locale: 'en-US',
    browser_user_agent: '',
    browser_version: '0.0.1',
    os_version: '10.15.7',
    referrer: '',
    referring_domain: '',
    referrer_current: '',
    referring_domain_current: '',
    release_channel: 'stable',
    client_build_number: 396858,
    client_event_source: null,
    client_version: '0.0.171',
    client_launch_id: '',
    client_heartbeat_session_id: '',
    has_client_mods: false,
    launch_signature: '',
    os_arch: 'x64',
    app_arch: 'x64',
    native_build_number: 0,
    installation_id: '',
    ...properties,
  };

  const json = JSON.stringify(props);

  if (json === cachedPropsJson && cachedEncoded) {
    return cachedEncoded;
  }

  cachedPropsJson = json;
  cachedEncoded = btoa(json);
  return cachedEncoded;
}

export function buildAuthorization(token: string): string {
  return token;
}

export interface RequestHeaders {
  authorization?: string;
  'x-super-properties': string;
  'x-fingerprint'?: string;
  'x-debug-options'?: string;
  'content-type': string;
  accept: string;
  'accept-encoding'?: string;
  'user-agent': string;
}

export function buildHeaders(
  options: {
    token?: string;
    fingerprint?: Fingerprint;
    superProperties?: Partial<ClientProperties>;
    reason?: string;
    isFormData?: boolean;
    userAgent?: string;
  } = {},
): Record<string, string> {
  const headers: Record<string, string> = {
    'x-super-properties': buildSuperProperties(options.superProperties),
    'content-type': options.isFormData ? 'multipart/form-data' : 'application/json',
    accept: '*/*',
    'user-agent':
      options.userAgent ??
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) discord/0.0.171 Chrome/134.0.6998.179 Electron/35.1.5 Safari/537.36',
  };

  if (options.token) {
    headers['authorization'] = options.token;
  }

  if (options.fingerprint) {
    headers['x-fingerprint'] = options.fingerprint;
  }

  if (options.reason) {
    headers['x-audit-log-reason'] = encodeURIComponent(options.reason);
  }

  return headers;
}

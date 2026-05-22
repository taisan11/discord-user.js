import { RestClient } from '../rest';
import type { KVStorage } from '../storage/Storage';
import type {
  AuthLoginResponse,
  AuthMFALoginResponse,
  AuthRegisterResponse,
  AuthenticatorType,
  ForgotPasswordResponse,
  GetAuthSessionsResponse,
  HandoffCreateResponse,
  HandoffExchangeResponse,
  LocationMetadataResponse,
  LoginJSONBody,
  LoginSource,
  MFALoginJSONBody,
  OneTimeLoginResponse,
  PasswordlessFinishResponse,
  PasswordlessStartResponse,
  PasswordStrengthResponse,
  RegisterJSONBody,
  ResetPasswordResponse,
  UsernameEligibilityResponse,
  UsernameSuggestionResponse,
} from '../types';
import { UserRoutes } from '../types/user/rest';
import { FingerprintManager } from './Fingerprint';
import { TokenStore } from './TokenStore';

export interface AuthClientOptions {
  token?: string;
  fingerprint?: string;
  storage?: KVStorage;
}

export class AuthClient {
  public readonly rest: RestClient;
  public readonly fingerprint: FingerprintManager;
  public readonly tokens: TokenStore;

  constructor(options: AuthClientOptions = {}) {
    this.rest = new RestClient({ token: options.token });
    this.fingerprint = new FingerprintManager(options.storage);
    this.tokens = new TokenStore(options.storage, options.token);
  }

  get isAuthenticated(): boolean {
    return this.rest.hasToken;
  }

  async login(
    login: string,
    password: string,
    options?: {
      undelete?: boolean;
      login_source?: LoginSource | null;
      gift_code_sku_id?: string;
    },
  ): Promise<AuthLoginResponse> {
    const body: LoginJSONBody & { fingerprint?: string } = {
      login,
      password,
      ...options,
    };

    if (this.fingerprint.current) {
      body.fingerprint = this.fingerprint.current;
    }

    const response = await this.rest.post<AuthLoginResponse>(UserRoutes.authLogin(), {
      body,
      auth: false,
    });

    if (response.token) {
      this.tokens.set(response.token);
      this.rest.setToken(response.token);
    }

    return response;
  }

  async verifyMFA(
    type: AuthenticatorType,
    ticket: string,
    code: string,
    options?: {
      login_instance_id?: string;
      login_source?: LoginSource | null;
    },
  ): Promise<AuthMFALoginResponse> {
    const body: MFALoginJSONBody = {
      ticket,
      code,
      ...options,
    };

    const response = await this.rest.post<AuthMFALoginResponse>(UserRoutes.authMFA(type), {
      body,
      auth: false,
    });

    this.tokens.set(response.token);
    this.rest.setToken(response.token);

    return response;
  }

  async startPasswordlessLogin(): Promise<PasswordlessStartResponse> {
    return this.rest.post<PasswordlessStartResponse>(UserRoutes.authConditionalStart(), {
      auth: false,
    });
  }

  async finishPasswordlessLogin(
    ticket: string,
    credential: string,
  ): Promise<PasswordlessFinishResponse> {
    const response = await this.rest.post<PasswordlessFinishResponse>(
      UserRoutes.authConditionalFinish(),
      { body: { ticket, credential }, auth: false },
    );

    this.tokens.set(response.token);
    this.rest.setToken(response.token);

    return response;
  }

  async authorizeIP(token: string): Promise<void> {
    await this.rest.post(UserRoutes.authAuthorizeIP(), {
      body: { token },
      auth: false,
    });
  }

  async register(options: RegisterJSONBody): Promise<AuthRegisterResponse> {
    const body: RegisterJSONBody = {
      ...options,
      fingerprint: options.fingerprint ?? this.fingerprint.current ?? undefined,
    };

    const response = await this.rest.post<AuthRegisterResponse>(UserRoutes.authRegister(), {
      body,
      auth: false,
    });

    if (response.token) {
      this.tokens.set(response.token);
      this.rest.setToken(response.token);
    }

    return response;
  }

  async registerPhone(phone: string): Promise<void> {
    await this.rest.post(UserRoutes.authRegisterPhone(), {
      body: { phone },
      auth: false,
    });
  }

  async getLocationMetadata(): Promise<LocationMetadataResponse> {
    return this.rest.get<LocationMetadataResponse>(UserRoutes.authLocationMetadata(), {
      auth: false,
    });
  }

  async validatePassword(password: string): Promise<PasswordStrengthResponse> {
    return this.rest.post<PasswordStrengthResponse>(UserRoutes.authPasswordValidate(), {
      body: { password },
      auth: false,
    });
  }

  async forgotPassword(login: string): Promise<ForgotPasswordResponse> {
    return this.rest.post<ForgotPasswordResponse>(UserRoutes.authForgot(), {
      body: { login },
      auth: false,
    });
  }

  async resetPassword(
    token: string,
    password: string,
    options?: {
      ticket?: string;
      code?: string;
      method?: AuthenticatorType;
      source?: string;
    },
  ): Promise<ResetPasswordResponse> {
    const response = await this.rest.post<ResetPasswordResponse>(UserRoutes.authReset(), {
      body: { token, password, ...options },
      auth: false,
    });

    if (response.token) {
      this.tokens.set(response.token);
      this.rest.setToken(response.token);
    }

    return response;
  }

  async oneTimeLogin(ticket: string): Promise<OneTimeLoginResponse> {
    const response = await this.rest.post<OneTimeLoginResponse>(UserRoutes.authOneTimeLogin(), {
      body: { ticket },
      auth: false,
    });

    this.tokens.set(response.token);
    this.rest.setToken(response.token);

    return response;
  }

  async getSessions(): Promise<GetAuthSessionsResponse> {
    return this.rest.get<GetAuthSessionsResponse>(UserRoutes.authSessions());
  }

  async logoutSessions(sessionIdHashes: string[]): Promise<void> {
    await this.rest.post(UserRoutes.authSessionsLogout(), {
      body: { session_id_hashes: sessionIdHashes },
    });
  }

  async logout(pushProvider?: string, pushToken?: string): Promise<void> {
    await this.rest.post(UserRoutes.authLogout(), {
      body: { provider: pushProvider, token: pushToken },
    });

    this.tokens.clear();
  }

  async createHandoffToken(key: string): Promise<HandoffCreateResponse> {
    return this.rest.post<HandoffCreateResponse>(UserRoutes.authHandoff(), {
      body: { key },
    });
  }

  async exchangeHandoffToken(key: string, handoffToken: string): Promise<HandoffExchangeResponse> {
    return this.rest.post<HandoffExchangeResponse>(UserRoutes.authHandoffExchange(), {
      body: { key, handoff_token: handoffToken },
      auth: false,
    });
  }

  async createFingerprint(): Promise<string> {
    const response = await this.rest.post<{ fingerprint: string }>(UserRoutes.authFingerprint(), {
      auth: false,
    });

    this.fingerprint.set(response.fingerprint as `${string}.${string}`);

    return response.fingerprint;
  }

  async getUsernameSuggestions(globalName?: string): Promise<UsernameSuggestionResponse> {
    return this.rest.get<UsernameSuggestionResponse>(UserRoutes.usernameSuggestions(false), {
      query: globalName ? { global_name: globalName } : undefined,
      auth: false,
    });
  }

  async checkUsernameEligibility(username: string): Promise<UsernameEligibilityResponse> {
    return this.rest.post<UsernameEligibilityResponse>(UserRoutes.usernameAttempt(false), {
      body: { username },
      auth: false,
    });
  }
}

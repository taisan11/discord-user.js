export const UserRoutes = {
  authLogin: () => '/auth/login' as const,
  authRegister: () => '/auth/register' as const,
  authRegisterPhone: () => '/auth/register/phone' as const,
  authLocationMetadata: () => '/auth/location-metadata' as const,
  authPasswordValidate: () => '/auth/password/validate' as const,
  authMFA: (type: string) => `/auth/mfa/${type}` as const,
  authConditionalStart: () => '/auth/conditional/start' as const,
  authConditionalFinish: () => '/auth/conditional/finish' as const,
  authAuthorizeIP: () => '/auth/authorize-ip' as const,
  authForgot: () => '/auth/forgot' as const,
  authReset: () => '/auth/reset' as const,
  authOneTimeLogin: () => '/auth/one-time-login' as const,
  authSessions: () => '/auth/sessions' as const,
  authSessionsLogout: () => '/auth/sessions/logout' as const,
  authLogout: () => '/auth/logout' as const,
  authHandoff: () => '/auth/handoff' as const,
  authHandoffExchange: () => '/auth/handoff/exchange' as const,
  authVerify: () => '/auth/verify' as const,
  authVerifyResend: () => '/auth/verify/resend' as const,
  authRecoveryStart: () => '/auth/recovery/start' as const,
  authRecoveryFinish: () => '/auth/recovery/finish' as const,

  authFingerprint: () => '/auth/fingerprint' as const,

  currentUser: () => '/users/@me' as const,
  user: (id: string) => `/users/${id}` as const,
  userProfile: (id?: string) => (id ? `/users/${id}/profile` : ('/users/@me/profile' as const)),
  userProfileMetadata: () => '/users/@me/profile/metadata' as const,
  userProfileGameWidgets: () => '/users/@me/profile/game-widgets' as const,
  userEmail: () => '/users/@me/email' as const,
  userEmailVerifyCode: () => '/users/@me/email/verify-code' as const,
  userPhone: () => '/users/@me/phone' as const,
  userPhoneReverify: () => '/users/@me/phone/reverify' as const,
  userDisable: () => '/users/@me/disable' as const,
  userDelete: () => '/users/@me' as const,
  userAgreements: () => '/users/@me/agreements' as const,
  userCaptcha: () => '/users/@me/captcha' as const,
  userHarvest: () => '/users/@me/harvest' as const,
  userPomelo: () => '/users/@me/pomelo' as const,
  usernameSuggestions: (authed?: boolean) =>
    authed
      ? '/unique-username/username-suggestions'
      : ('/unique-username/username-suggestions-unauthed' as const),
  usernameAttempt: (authed?: boolean) =>
    authed
      ? '/unique-username/username-attempt'
      : ('/unique-username/username-attempt-unauthed' as const),

  relationships: (id?: string) =>
    id ? `/users/@me/relationships/${id}` : ('/users/@me/relationships' as const),
  relationshipsBulk: () => '/users/@me/relationships/bulk' as const,
  relationshipsIgnore: (id: string) => `/users/@me/relationships/${id}/ignore` as const,
  gameRelationships: (id?: string) =>
    id ? `/users/@me/game-relationships/${id}` : ('/users/@me/game-relationships' as const),
  gameRelationshipsApp: (userId: string, appId: string) =>
    `/users/@me/game-relationships/${userId}/${appId}` as const,
  friendSuggestions: (id?: string) =>
    id ? `/friend-suggestions/${id}` : ('/friend-suggestions' as const),

  settings: () => '/users/@me/settings' as const,
  consent: () => '/users/@me/consent' as const,
  emailSettings: () => '/users/@me/email-settings' as const,
  notificationSettings: () => '/users/@me/notification-settings' as const,
  notificationSnapshots: (id?: string) =>
    id
      ? `/users/@me/notification-settings/snapshots/${id}`
      : ('/users/@me/notification-settings/snapshots' as const),
  notificationSnapshotRestore: (id: string) =>
    `/users/@me/notification-settings/snapshots/${id}/restore-guilds` as const,
  guildSettings: (guildId: string) => `/users/@me/guilds/${guildId}/settings` as const,
  guildSettingsBulk: () => '/users/@me/guilds/settings' as const,
  audioSettings: (context: string, userId: string) =>
    `/users/@me/audio-settings/${context}/${userId}` as const,

  notes: (userId: string) => `/users/@me/notes/${userId}` as const,

  connections: (type?: string, id?: string) => {
    if (type && id) return `/users/@me/connections/${type}/${id}` as const;
    return '/users/@me/connections' as const;
  },
  connectionAuthorize: (type: string) => `/connections/${type}/authorize` as const,
  connectionsCallback: (type: string) => `/connections/${type}/callback` as const,
  connectionsContacts: (id: string) => `/users/@me/connections/contacts/${id}` as const,
  connectionsDomain: (id: string) => `/users/@me/connections/domain/${id}` as const,
  linkedConnections: () => '/users/@me/linked-connections' as const,

  safetyHub: () => '/safety-hub/@me' as const,
  safetyHubSuspended: () => '/safety-hub/suspended/@me' as const,
  safetyReviewRequest: (id: string) => `/safety-hub/request-review/${id}` as const,

  familyCenter: () => '/family-center/@me' as const,
  familyCenterLinkCode: () => '/family-center/@me/link-code' as const,
  linkedUsers: () => '/users/@me/linked-users' as const,

  mfaTOTP: () => '/users/@me/mfa/totp' as const,
  mfaSMS: () => '/users/@me/mfa/sms' as const,
  mfaBackupCodes: () => '/users/@me/mfa/backup-codes' as const,
  mfaWebAuthn: (id?: string) =>
    id ? `/users/@me/mfa/webauthn/${id}` : ('/users/@me/mfa/webauthn' as const),

  billingSubscriptions: (id?: string) =>
    id ? `/users/@me/billing/subscriptions/${id}` : ('/users/@me/billing/subscriptions' as const),
  billingPaymentSources: (id?: string) =>
    id
      ? `/users/@me/billing/payment-sources/${id}`
      : ('/users/@me/billing/payment-sources' as const),
  billingCountryCode: () => '/users/@me/billing/country-code' as const,
  entitlementsGifts: (code?: string) =>
    code ? `/users/@me/entitlements/gifts/${code}` : ('/users/@me/entitlements/gifts' as const),

  experiments: () => '/experiments' as const,
  apexExperiments: () => '/apex/experiments' as const,
  apexExperimentsMetadata: () => '/apex/experiments/metadata' as const,

  consolesConnectRequest: (nonce?: string) =>
    nonce ? `/consoles/connect-request/${nonce}` : ('/consoles/connect-request' as const),
  consolesDevices: (type: string) => `/consoles/${type}/devices` as const,
  consolesDeviceCommands: (type: string, id: string) =>
    `/consoles/${type}/devices/${id}/commands` as const,

  phoneVerification: () => '/phone-verifications/verify' as const,
  phoneVerificationResend: () => '/phone-verifications/resend' as const,
} as const;

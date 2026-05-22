import { UserRoutes } from '../types/user/rest';
import { BaseResource } from './BaseResource';

export class AuthResource extends BaseResource {
  async changeEmail(email: string, password: string): Promise<void> {
    await this.rest.put(UserRoutes.userEmail(), { body: { email, password } });
  }

  async verifyEmailChangeCode(code: string): Promise<void> {
    await this.rest.post(UserRoutes.userEmailVerifyCode(), { body: { code } });
  }

  async addPhone(phone: string): Promise<void> {
    await this.rest.post(UserRoutes.userPhone(), { body: { phone } });
  }

  async reverifyPhone(): Promise<void> {
    await this.rest.post(UserRoutes.userPhoneReverify());
  }

  async removePhone(password: string): Promise<void> {
    await this.rest.delete(UserRoutes.userPhone(), { body: { password } });
  }

  async verifyPhone(phone: string, code: string): Promise<void> {
    await this.rest.post(UserRoutes.phoneVerification(), {
      body: { phone, code },
      auth: false,
    });
  }

  async resendPhoneCode(phone: string): Promise<void> {
    await this.rest.post(UserRoutes.phoneVerificationResend(), {
      body: { phone },
      auth: false,
    });
  }

  async enableTOTP(password: string, code?: string): Promise<void> {
    await this.rest.post(UserRoutes.mfaTOTP(), {
      body: { password, code },
    });
  }

  async disableTOTP(code: string): Promise<void> {
    await this.rest.delete(UserRoutes.mfaTOTP(), { body: { code } });
  }

  async enableSMS(phone: string): Promise<void> {
    await this.rest.post(UserRoutes.mfaSMS(), { body: { phone } });
  }

  async disableSMS(code: string): Promise<void> {
    await this.rest.delete(UserRoutes.mfaSMS(), { body: { code } });
  }

  async getBackupCodes(password: string): Promise<{ codes: string[] }> {
    return this.rest.get<{ codes: string[] }>(UserRoutes.mfaBackupCodes(), {
      query: { password },
    });
  }

  async regenerateBackupCodes(password: string): Promise<{ codes: string[] }> {
    return this.rest.put<{ codes: string[] }>(UserRoutes.mfaBackupCodes(), {
      body: { password },
    });
  }
}

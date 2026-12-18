import type { AuthActionResult } from '@vybe/shared-types';

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignupPayload {
  fullName: string;
  username: string;
  email: string;
  password: string;
}

export interface AuthService {
  login(input: LoginPayload): Promise<AuthActionResult>;
  signup(input: SignupPayload): Promise<AuthActionResult>;
  requestPasswordReset(email: string): Promise<AuthActionResult>;
  resetPassword(newPassword: string): Promise<AuthActionResult>;
  checkUsernameAvailability(username: string): Promise<boolean>;
}

const delay = (ms = 650) => new Promise<void>((resolve) => setTimeout(() => resolve(), ms));

/**
 * Development-only mock authentication adapter.
 * Simulates auth flows locally without a real database or Supabase connection.
 */
export class MockAuthService implements AuthService {
  async login(input: LoginPayload): Promise<AuthActionResult> {
    await delay();
    if (input.email.toLowerCase() === 'error@vybe.app') {
      return { success: false, message: 'Invalid email or password (simulated error).' };
    }
    return {
      success: true,
      message: 'Signed in (simulated development session).',
      session: {
        isSimulated: true,
        accessToken: 'mock_dev_token',
        user: {
          id: 'usr_mock_01',
          email: input.email,
          fullName: 'VYBE Creator',
          username: input.email.split('@')[0] || 'vybe_user',
          emailVerified: true,
        },
      },
    };
  }

  async signup(input: SignupPayload): Promise<AuthActionResult> {
    await delay();
    return {
      success: true,
      message: 'Account created (simulated — not persisted to a database).',
      session: {
        isSimulated: true,
        accessToken: 'mock_dev_token',
        user: {
          id: 'usr_mock_02',
          email: input.email,
          fullName: input.fullName,
          username: input.username,
          emailVerified: false,
        },
      },
    };
  }

  async requestPasswordReset(email: string): Promise<AuthActionResult> {
    await delay();
    return {
      success: true,
      message: `Simulated reset link prepared for ${email}.`,
    };
  }

  async resetPassword(): Promise<AuthActionResult> {
    await delay();
    return {
      success: true,
      message: 'Password updated (simulated).',
    };
  }

  async checkUsernameAvailability(username: string): Promise<boolean> {
    await delay(250);
    const reserved = ['admin', 'vybe', 'moderator', 'support'];
    return !reserved.includes(username.toLowerCase());
  }
}

export const authService: AuthService = new MockAuthService();

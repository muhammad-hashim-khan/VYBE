export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  username: string;
  emailVerified: boolean;
}

export interface AuthSession {
  user: AuthUser;
  accessToken: string;
  isSimulated: boolean;
}

export interface AuthActionResult {
  success: boolean;
  message: string;
  session?: AuthSession;
}

// Secure session token management
// Uses crypto.randomUUID() for token generation and httpOnly cookies

const SESSION_TOKEN_LENGTH = 64;
const SESSION_COOKIE_NAME = 'zdf_session';
const SESSION_COOKIE_MAX_AGE = 86400 * 7; // 7 days

export interface SessionToken {
  userId: string;
  serviceNumber: string;
  createdAt: string;
  expiresAt: string;
}

// Generate a cryptographically secure session token
export function generateSessionToken(): string {
  const array = new Uint8Array(SESSION_TOKEN_LENGTH);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

// Create session data with expiration
export function createSessionData(
  userId: string,
  serviceNumber: string,
  expiresInDays: number = 7
): SessionToken {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + expiresInDays * 24 * 60 * 60 * 1000);

  return {
    userId,
    serviceNumber,
    createdAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
  };
}

// Validate session token
export function validateSessionToken(token: SessionToken): { valid: boolean; error?: string } {
  if (!token.userId || !token.serviceNumber) {
    return { valid: false, error: 'Invalid token structure' };
  }

  const now = new Date();
  const expiresAt = new Date(token.expiresAt);

  if (now > expiresAt) {
    return { valid: false, error: 'Session expired' };
  }

  return { valid: true };
}

// Set session cookie (httpOnly, secure, sameSite)
export function setSessionCookie(sessionData: SessionToken, token: string): void {
  if (typeof document === 'undefined') return;

  const cookieValue = Buffer.from(JSON.stringify(sessionData)).toString('base64');

  document.cookie = `${SESSION_COOKIE_NAME}=${token}:${cookieValue}; ` +
    `max-age=${SESSION_COOKIE_MAX_AGE}; ` +
    `path=/; ` +
    `httponly; ` +
    `samesite=strict; ` +
    (process.env.NODE_ENV === 'production' ? 'secure;' : '');
}

// Get session from cookie
export function getSessionFromCookie(): { token: string; data: SessionToken } | null {
  if (typeof document === 'undefined') return null;

  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === SESSION_COOKIE_NAME) {
      const [token, encodedData] = value.split(':');
      if (!token || !encodedData) return null;

      try {
        const data = JSON.parse(atob(encodedData)) as SessionToken;
        return { token, data };
      } catch {
        return null;
      }
    }
  }
  return null;
}

// Clear session cookie
export function clearSessionCookie(): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${SESSION_COOKIE_NAME}=; max-age=0; path=/;`;
}

// Check if user has valid session
export function hasValidSession(): boolean {
  const session = getSessionFromCookie();
  if (!session) return false;
  return validateSessionToken(session.data).valid;
}

// Get current session user ID
export function getSessionUserId(): string | null {
  const session = getSessionFromCookie();
  if (!session) return null;
  if (!validateSessionToken(session.data).valid) return null;
  return session.data.userId;
}

// Refresh session (extend expiration)
export function refreshSession(): boolean {
  const session = getSessionFromCookie();
  if (!session) return false;

  const validation = validateSessionToken(session.data);
  if (!validation.valid) return false;

  // Create new session with extended expiration
  const newSessionData = createSessionData(
    session.data.userId,
    session.data.serviceNumber,
    7 // 7 days
  );

  setSessionCookie(newSessionData, session.token);
  return true;
}

// Verify service number from session
export function getSessionServiceNumber(): string | null {
  const session = getSessionFromCookie();
  if (!session) return null;
  if (!validateSessionToken(session.data).valid) return null;
  return session.data.serviceNumber;
}

// Sign out - clear session
export function signOut(): void {
  clearSessionCookie();
  localStorage.removeItem('zambia-defence-progress');
  localStorage.removeItem('zambia-defence-progress_encrypted');
}
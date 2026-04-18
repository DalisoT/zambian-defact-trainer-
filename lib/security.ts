// Rate limiting utility for API protection
// Uses in-memory store with sliding window algorithm

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface RateLimitConfig {
  windowMs: number;      // Time window in milliseconds
  maxRequests: number;    // Max requests per window
  keyPrefix: string;      // Prefix for storage keys
}

class RateLimiter {
  private store: Map<string, RateLimitEntry> = new Map();
  private config: RateLimitConfig;

  constructor(config: RateLimitConfig) {
    this.config = config;

    // Cleanup expired entries periodically
    if (typeof window === 'undefined') {
      setInterval(() => this.cleanup(), 60000);
    }
  }

  // Check if request is allowed
  isAllowed(identifier: string): { allowed: boolean; remaining: number; resetIn: number } {
    const now = Date.now();
    const key = `${this.config.keyPrefix}:${identifier}`;
    const entry = this.store.get(key);

    // No existing entry or expired
    if (!entry || now > entry.resetAt) {
      this.store.set(key, {
        count: 1,
        resetAt: now + this.config.windowMs,
      });

      return {
        allowed: true,
        remaining: this.config.maxRequests - 1,
        resetIn: this.config.windowMs,
      };
    }

    // Within window, check count
    if (entry.count < this.config.maxRequests) {
      entry.count++;
      return {
        allowed: true,
        remaining: this.config.maxRequests - entry.count,
        resetIn: entry.resetAt - now,
      };
    }

    // Rate limit exceeded
    return {
      allowed: false,
      remaining: 0,
      resetIn: entry.resetAt - now,
    };
  }

  // Reset rate limit for identifier
  reset(identifier: string): void {
    const key = `${this.config.keyPrefix}:${identifier}`;
    this.store.delete(key);
  }

  // Get current status
  getStatus(identifier: string): { count: number; remaining: number; resetIn: number } {
    const now = Date.now();
    const key = `${this.config.keyPrefix}:${identifier}`;
    const entry = this.store.get(key);

    if (!entry || now > entry.resetAt) {
      return { count: 0, remaining: this.config.maxRequests, resetIn: 0 };
    }

    return {
      count: entry.count,
      remaining: Math.max(0, this.config.maxRequests - entry.count),
      resetIn: entry.resetAt - now,
    };
  }

  // Cleanup expired entries
  private cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.store.entries()) {
      if (now > entry.resetAt) {
        this.store.delete(key);
      }
    }
  }
}

// Pre-configured rate limiters for different endpoints
export const apiRateLimiters = {
  // General API: 100 requests per minute
  general: new RateLimiter({
    windowMs: 60000,
    maxRequests: 100,
    keyPrefix: 'rl_general',
  }),

  // Auth endpoints: 10 requests per minute (strict)
  auth: new RateLimiter({
    windowMs: 60000,
    maxRequests: 10,
    keyPrefix: 'rl_auth',
  }),

  // Content generation: 5 requests per minute (expensive)
  contentGen: new RateLimiter({
    windowMs: 60000,
    maxRequests: 5,
    keyPrefix: 'rl_content',
  }),

  // Search: 30 requests per minute
  search: new RateLimiter({
    windowMs: 60000,
    maxRequests: 30,
    keyPrefix: 'rl_search',
  }),

  // File upload: 10 requests per 5 minutes
  upload: new RateLimiter({
    windowMs: 300000,
    maxRequests: 10,
    keyPrefix: 'rl_upload',
  }),
};

// Middleware helper for API routes
export function checkRateLimit(
  identifier: string,
  limiter: RateLimiter
): { success: boolean; error?: string; headers?: Record<string, string> } {
  const result = limiter.isAllowed(identifier);

  const headers = {
    'X-RateLimit-Remaining': String(result.remaining),
    'X-RateLimit-Reset': String(Math.ceil(result.resetIn / 1000)),
  };

  if (!result.allowed) {
    return {
      success: false,
      error: `Rate limit exceeded. Try again in ${Math.ceil(result.resetIn / 1000)} seconds.`,
      headers,
    };
  }

  return { success: true, headers };
}

// Get client IP or identifier for rate limiting
export function getClientIdentifier(request: Request): string {
  // Try to get real IP from various headers
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }

  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp;
  }

  // Fallback to a hash of user agent
  const userAgent = request.headers.get('user-agent') || 'unknown';
  let hash = 0;
  for (let i = 0; i < userAgent.length; i++) {
    const char = userAgent.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return `ua_${Math.abs(hash).toString(16)}`;
}

// Sanitize filename to prevent path traversal
export function sanitizeFileName(fileName: string): string {
  // Remove path components
  const sanitized = fileName.replace(/^.*[\\\/]/, '');
  // Remove any non-alphanumeric characters except dash, underscore, dot
  return sanitized.replace(/[^a-zA-Z0-9_.-]/g, '_');
}

// Sanitize user input for search queries
export function sanitizeSearchQuery(query: string): string {
  // Remove potentially dangerous characters
  return query
    .replace(/[<>\"'&]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200); // Limit length
}

// Content Security Policy header
export const CSP_HEADER = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://*.supabase.co https://*.groq.com https://api.minimaxi.com",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "base-uri 'self'",
  ].join('; '),
};

// Security headers to apply to all responses
export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  ...CSP_HEADER,
};
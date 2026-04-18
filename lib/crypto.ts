// Client-side encryption utility
// Uses AES-GCM via Web Crypto API for secure localStorage encryption

const ALGORITHM = 'AES-GCM';
const KEY_LENGTH = 256;
const IV_LENGTH = 12;
const SALT_LENGTH = 16;
const ITERATIONS = 100000;

// Generate a key from password using PBKDF2
async function deriveKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const passwordBuffer = encoder.encode(password);

  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    passwordBuffer,
    'PBKDF2',
    false,
    ['deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt.buffer as ArrayBuffer,
      iterations: ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: ALGORITHM, length: KEY_LENGTH },
    false,
    ['encrypt', 'decrypt']
  );
}

// Get or create encryption key (stored in memory, cleared on page refresh)
// This is a simplified approach - in production, consider using IndexedDB for key storage
let cachedKey: CryptoKey | null = null;
let cachedSalt: Uint8Array | null = null;

async function getEncryptionKey(): Promise<CryptoKey> {
  if (cachedKey) return cachedKey;

  // Use a combination of device info and a stored salt as the password
  // This provides some protection even if localStorage is compromised
  const deviceId = getDeviceId();
  const storedSalt = localStorage.getItem('zdf_crypto_salt');

  if (storedSalt && !cachedSalt) {
    const saltArray = base64ToArray(storedSalt);
    cachedSalt = saltArray;
  }

  if (cachedSalt) {
    return deriveKey(deviceId, cachedSalt);
  }

  // Generate new salt
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  localStorage.setItem('zdf_crypto_salt', arrayToBase64(salt));
  cachedSalt = salt;

  return deriveKey(deviceId, salt);
}

// Get a unique device identifier (browser fingerprint)
function getDeviceId(): string {
  // Create a fingerprint from available browser info
  const components = [
    typeof navigator !== 'undefined' ? navigator.userAgent : 'node',
    typeof navigator !== 'undefined' ? navigator.language : 'en',
    typeof screen !== 'undefined' ? String(screen.width) : '0',
    typeof screen !== 'undefined' ? String(screen.height) : '0',
    String(new Date().getTimezoneOffset()),
  ].join('|');

  return hashString(components);
}

// Simple string hash function
function hashString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

// Convert Uint8Array to base64 string
function arrayToBase64(array: Uint8Array): string {
  const binary = String.fromCharCode(...array);
  return btoa(binary);
}

// Convert base64 string to Uint8Array
function base64ToArray(base64: string): Uint8Array {
  const binary = atob(base64);
  const array = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    array[i] = binary.charCodeAt(i);
  }
  return array;
}

// Encrypt data
export async function encrypt(data: string): Promise<string> {
  try {
    const key = await getEncryptionKey();
    const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
    const encoder = new TextEncoder();
    const dataBuffer = encoder.encode(data);

    const encrypted = await crypto.subtle.encrypt(
      { name: ALGORITHM, iv: iv.buffer as ArrayBuffer },
      key,
      dataBuffer
    );

    // Combine IV + encrypted data
    const combined = new Uint8Array(iv.length + encrypted.byteLength);
    combined.set(iv);
    combined.set(new Uint8Array(encrypted), iv.length);

    return arrayToBase64(combined);
  } catch (error) {
    console.error('Encryption failed:', error);
    throw new Error('Failed to encrypt data');
  }
}

// Decrypt data
export async function decrypt(encryptedData: string): Promise<string> {
  try {
    const key = await getEncryptionKey();
    const combined = base64ToArray(encryptedData);

    const iv = combined.slice(0, IV_LENGTH);
    const data = combined.slice(IV_LENGTH);

    const decrypted = await crypto.subtle.decrypt(
      { name: ALGORITHM, iv: iv.buffer as ArrayBuffer },
      key,
      data
    );

    const decoder = new TextDecoder();
    return decoder.decode(decrypted);
  } catch (error) {
    console.error('Decryption failed:', error);
    // Return empty string on failure (data corrupted or wrong key)
    return '';
  }
}

// Encrypt an object (JSON stringify then encrypt)
export async function encryptObject<T>(obj: T): Promise<string> {
  const json = JSON.stringify(obj);
  return encrypt(json);
}

// Decrypt and parse JSON back to object
export async function decryptObject<T>(encryptedData: string): Promise<T | null> {
  try {
    const json = await decrypt(encryptedData);
    if (!json) return null;
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

// Securely store sensitive data in localStorage
export async function secureSetItem(key: string, value: string): Promise<void> {
  const encrypted = await encrypt(value);
  localStorage.setItem(key, encrypted);
}

// Securely retrieve and decrypt data from localStorage
export async function secureGetItem(key: string): Promise<string | null> {
  const encrypted = localStorage.getItem(key);
  if (!encrypted) return null;
  return decrypt(encrypted);
}

// Securely store an object
export async function secureSetObject<T>(key: string, obj: T): Promise<void> {
  const encrypted = await encryptObject(obj);
  localStorage.setItem(key, encrypted);
}

// Securely retrieve and parse an object
export async function secureGetObject<T>(key: string): Promise<T | null> {
  const encrypted = localStorage.getItem(key);
  if (!encrypted) return null;
  return decryptObject<T>(encrypted);
}

// Clear cached key (call on logout)
export function clearCachedKey(): void {
  cachedKey = null;
  cachedSalt = null;
}

// Re-initialize key with stored salt
export async function reinitializeKey(): Promise<void> {
  cachedKey = null;
  cachedSalt = null;
  if (localStorage.getItem('zdf_crypto_salt')) {
    await getEncryptionKey();
  }
}
// Input validation and output-safety helpers. Backend validation is still mandatory.
export const LIMITS = { name: 50, email: 100, phone: 10, password: 64, text: 200, chat: 300, comment: 300 };

const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g;

// Removes control characters and angle brackets, trims, and caps the length.
export function cleanText(value, max = LIMITS.text) {
  return String(value ?? '').replace(CONTROL_CHARS, '').replace(/[<>]/g, '').trim().slice(0, max);
}

export function checkName(value) {
  const v = String(value ?? '').trim();
  if (!v) return 'Full name is required.';
  if (!/^[A-Za-z][A-Za-z .'-]{1,49}$/.test(v)) return "Name can only use letters, spaces, dots, apostrophes, and hyphens.";
  return null;
}

export function checkEmail(value) {
  const v = String(value ?? '').trim().toLowerCase();
  if (!v) return 'Email is required.';
  if (v.length > LIMITS.email) return 'Email is too long.';
  if (!/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(v)) return 'Enter a valid email address.';
  return null;
}

export function checkPhone(value) {
  const v = String(value ?? '').replace(/\s/g, '');
  if (!v) return 'Mobile number is required.';
  if (!/^\d{10}$/.test(v)) return 'Enter a 10-digit mobile number.';
  return null;
}

export function checkPassword(value) {
  const v = String(value ?? '');
  if (!v) return 'Password is required.';
  if (v.length < 8 || v.length > LIMITS.password) return 'Password must be 8 to 64 characters.';
  if (!/[A-Za-z]/.test(v) || !/\d/.test(v)) return 'Password must include a letter and a number.';
  return null;
}

// Returns the normalized URL only for https links to allowlisted hosts. Otherwise null.
export function safeExternalUrl(raw, allowedHosts = []) {
  try {
    const url = new URL(String(raw));
    if (url.protocol !== 'https:' || !allowedHosts.includes(url.hostname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

// Allows only same-site paths such as /booking. Blocks //host, backslashes and absolute URLs.
export function safeInternalPath(raw, fallback = '/') {
  return typeof raw === 'string' && raw.startsWith('/') && !raw.startsWith('//') && /^\/[A-Za-z0-9/_-]*$/.test(raw)
    ? raw
    : fallback;
}
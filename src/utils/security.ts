// ── Input Sanitization ────────────────────────────────────────────────────────

const HTML_TAGS_RE = /<[^>]*>/g
const DANGEROUS_CHARS_RE = /[<>"'`\\]/g

/** Strip HTML tags and dangerous characters from free-text input. */
export function sanitizeText(input: string, maxLength = 500): string {
  return input
    .replace(HTML_TAGS_RE, '')
    .replace(DANGEROUS_CHARS_RE, '')
    .trim()
    .slice(0, maxLength)
}

/** Allow only valid phone characters: digits, +, spaces, dashes, parens. */
export function sanitizePhone(input: string): string {
  return input.replace(/[^0-9+\s\-()]/g, '').slice(0, 20)
}

/** Allow only printable name characters (letters, spaces, hyphens, apostrophes). */
export function sanitizeName(input: string): string {
  return input.replace(/[^a-zA-ZğüşöçıİĞÜŞÖÇ\s\-'.]/g, '').slice(0, 100)
}


// ── Reservation Rate Limiting ─────────────────────────────────────────────────
// Prevents a single browser from spamming the reservation form.
// Allows max 3 submissions per 10-minute window, tracked in localStorage.

const RES_RATE_KEY = 'alibaba_res_ts'
const RES_MAX = 3
const RES_WINDOW_MS = 10 * 60 * 1000

export function checkReservationRateLimit(): { allowed: boolean; waitMinutes?: number } {
  const now = Date.now()
  let timestamps: number[] = []

  try {
    const raw = localStorage.getItem(RES_RATE_KEY)
    timestamps = raw ? (JSON.parse(raw) as number[]) : []
  } catch {
    return { allowed: true }
  }

  const recent = timestamps.filter(t => now - t < RES_WINDOW_MS)

  if (recent.length >= RES_MAX) {
    const oldest = Math.min(...recent)
    const waitMs = RES_WINDOW_MS - (now - oldest)
    return { allowed: false, waitMinutes: Math.ceil(waitMs / 60_000) }
  }

  recent.push(now)
  try {
    localStorage.setItem(RES_RATE_KEY, JSON.stringify(recent))
  } catch {
    // localStorage quota exceeded — allow the request anyway
  }

  return { allowed: true }
}


// ── Admin Login Brute-Force Protection ────────────────────────────────────────
// Locks out the login form for 15 minutes after 5 consecutive failures.
// State is stored in sessionStorage (cleared when the browser tab closes).

const LOGIN_ATTEMPT_KEY = 'admin_login_state'
const LOGIN_MAX_ATTEMPTS = 5
const LOGIN_LOCKOUT_MS = 15 * 60 * 1000

interface LoginState {
  failCount: number
  lockedUntil: number | null
}

function readLoginState(): LoginState {
  try {
    const raw = sessionStorage.getItem(LOGIN_ATTEMPT_KEY)
    return raw ? (JSON.parse(raw) as LoginState) : { failCount: 0, lockedUntil: null }
  } catch {
    return { failCount: 0, lockedUntil: null }
  }
}

function writeLoginState(state: LoginState) {
  try {
    sessionStorage.setItem(LOGIN_ATTEMPT_KEY, JSON.stringify(state))
  } catch { /* ignore */ }
}

/** Returns true if currently locked out, and the number of seconds remaining. */
export function getLoginLockout(): { locked: boolean; secondsLeft: number } {
  const state = readLoginState()
  if (state.lockedUntil && Date.now() < state.lockedUntil) {
    return { locked: true, secondsLeft: Math.ceil((state.lockedUntil - Date.now()) / 1000) }
  }
  return { locked: false, secondsLeft: 0 }
}

/** Call on a successful login to clear the failure counter. */
export function recordLoginSuccess() {
  writeLoginState({ failCount: 0, lockedUntil: null })
}

/**
 * Call on a failed login attempt.
 * Returns updated lockout state (may immediately lock if threshold is hit).
 */
export function recordLoginFailure(): { locked: boolean; attemptsLeft: number } {
  const state = readLoginState()

  // If a previous lockout expired, reset the counter
  if (state.lockedUntil && Date.now() >= state.lockedUntil) {
    writeLoginState({ failCount: 0, lockedUntil: null })
    return { locked: false, attemptsLeft: LOGIN_MAX_ATTEMPTS - 1 }
  }

  state.failCount += 1

  if (state.failCount >= LOGIN_MAX_ATTEMPTS) {
    state.lockedUntil = Date.now() + LOGIN_LOCKOUT_MS
    state.failCount = 0
    writeLoginState(state)
    return { locked: true, attemptsLeft: 0 }
  }

  writeLoginState(state)
  return { locked: false, attemptsLeft: LOGIN_MAX_ATTEMPTS - state.failCount }
}

import { useState, FormEvent, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getLoginLockout,
  recordLoginSuccess,
  recordLoginFailure,
} from '../../utils/security'

const ADMIN_EMAIL = 'direncuy@gmail.com'
const ADMIN_PASSWORD = 'oealtay61'

const inputClass =
  'w-full bg-charcoal border border-cream/15 text-cream placeholder-cream/25 px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [lockoutSeconds, setLockoutSeconds] = useState(0)
  const navigate = useNavigate()

  // Countdown timer while locked out
  useEffect(() => {
    const { locked, secondsLeft } = getLoginLockout()
    if (locked) setLockoutSeconds(secondsLeft)
  }, [])

  useEffect(() => {
    if (lockoutSeconds <= 0) return
    const id = setInterval(() => {
      setLockoutSeconds(s => {
        if (s <= 1) { clearInterval(id); setError(''); return 0 }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [lockoutSeconds])

  const isLocked = lockoutSeconds > 0

  function formatLockout(s: number) {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return m > 0 ? `${m}d ${sec}s` : `${sec}s`
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (isLocked) return

    const lockout = getLoginLockout()
    if (lockout.locked) {
      setLockoutSeconds(lockout.secondsLeft)
      return
    }

    setLoading(true)
    setError('')

    try {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        localStorage.setItem('admin_authenticated', 'true')
        recordLoginSuccess()
        navigate('/admin', { replace: true })
      } else {
        throw new Error('invalid')
      }
    } catch {
      const result = recordLoginFailure()
      if (result.locked) {
        setLockoutSeconds(15 * 60)
        setError('Çok fazla hatalı giriş. 15 dakika sonra tekrar deneyin.')
      } else {
        setError(
          `E-posta veya şifre hatalı. ${result.attemptsLeft} deneme hakkınız kaldı.`
        )
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-charcoal flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="text-4xl mb-3">🔥</div>
          <h1 className="font-serif text-cream text-2xl">Ali Baba Yönetim</h1>
          <p className="text-cream/40 text-xs mt-1 tracking-widest uppercase">Admin Paneli</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-cream/50 text-[11px] tracking-widest uppercase block mb-2">E-posta</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={inputClass}
              placeholder="admin@alibaba.com"
              required
              disabled={isLocked}
              autoComplete="username"
            />
          </div>
          <div>
            <label className="text-cream/50 text-[11px] tracking-widest uppercase block mb-2">Şifre</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={inputClass}
              placeholder="••••••••"
              required
              disabled={isLocked}
              autoComplete="current-password"
            />
          </div>

          {/* Lockout banner */}
          {isLocked && (
            <div className="border border-red-500/40 bg-red-500/10 text-red-400 text-sm px-4 py-3 text-center">
              Hesap kilitlendi. {formatLockout(lockoutSeconds)} sonra tekrar deneyin.
            </div>
          )}

          {/* Error message */}
          {error && !isLocked && (
            <div className="border border-red-500/40 bg-red-500/10 text-red-400 text-sm px-4 py-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || isLocked}
            className="btn-primary w-full text-[11px] disabled:opacity-50 mt-2"
          >
            {loading ? 'Giriş yapılıyor…' : isLocked ? `Kilitli (${formatLockout(lockoutSeconds)})` : 'Giriş Yap'}
          </button>
        </form>
      </div>
    </div>
  )
}

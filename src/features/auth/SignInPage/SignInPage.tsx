import { useState } from 'react'
import { Button } from '@/components/ui/Button/Button'
import { Input } from '@/components/ui/Input/Input'
import { Footer } from '@/components/ui/Footer/Footer'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { signIn, clearAuthError } from '@/store/authSlice'
import {
  ASSET_CTM_LOGO,
  ASSET_BG_SIGNIN,
  ASSET_BLUR_CIRCLE_MINI,
} from '@/assets/figma'
import styles from './SignInPage.module.css'

export function SignInPage() {
  const dispatch = useAppDispatch()
  const status = useAppSelector((state) => state.auth.status)
  const errorMessage = useAppSelector((state) => state.auth.errorMessage)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const isLoading = status === 'loading'

  function handleEmailChange(value: string) {
    setEmail(value)
    if (emailError) setEmailError('')
    if (status === 'error') dispatch(clearAuthError())
  }

  function handlePasswordChange(value: string) {
    setPassword(value)
    if (passwordError) setPasswordError('')
    if (status === 'error') dispatch(clearAuthError())
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    let hasError = false
    if (!email.trim()) {
      setEmailError('Please enter your email address.')
      hasError = true
    }
    if (!password) {
      setPasswordError('Please enter your password.')
      hasError = true
    }
    if (hasError) return

    await dispatch(signIn({ email, password }))
  }

  return (
    <div className={styles.page}>
      {/* Background image strip */}
      <div className={styles.bgStrip} aria-hidden="true">
        <img src={ASSET_BG_SIGNIN} alt="" className={styles.bgImage} />
      </div>

      {/* Header */}
      <header className={styles.header}>
        <img src={ASSET_CTM_LOGO} alt="CTM Logo" className={styles.logo} width={168} height={57} />
        <div className={styles.headerLink}>
          <span>Don&apos;t have an account?</span>
          <button type="button" onClick={(e) => e.preventDefault()}>
            Sign up
          </button>
        </div>
      </header>

      {/* Login card */}
      <main className={styles.cardWrapper}>
        <div className={styles.card}>
          <img
            src={ASSET_BLUR_CIRCLE_MINI}
            alt=""
            className={styles.blurCircle}
            aria-hidden="true"
            width={300}
            height={300}
          />

          <h1 className={styles.cardTitle}>Login</h1>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.fields}>
              <Input
                id="email"
                label="E-mail"
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="demo@ctm.com"
                error={emailError}
                autoComplete="email"
              />
              <Input
                id="password"
                label="Password"
                type="password"
                value={password}
                onChange={handlePasswordChange}
                placeholder="••••••••"
                error={passwordError}
                autoComplete="current-password"
              />
            </div>

            {status === 'error' && errorMessage && (
              <p className={styles.serverError} role="alert">
                {errorMessage}
              </p>
            )}

            <div className={styles.formBottom}>
              <button
                type="button"
                className={styles.forgotLink}
                onClick={(e) => e.preventDefault()}
              >
                Forgot password?
              </button>
              <div className={styles.actions}>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in…' : 'Sign in'}
                </Button>
              </div>
            </div>

            <p className={styles.consent}>
              By clicking &quot;Sign in&quot; you agree to the{' '}
              <button type="button" onClick={(e) => e.preventDefault()}>
                Terms of Service
              </button>{' '}
              and acknowledge the{' '}
              <button type="button" onClick={(e) => e.preventDefault()}>
                Privacy policy.
              </button>
            </p>
          </form>
        </div>
      </main>

      {/* Need help */}
      <div className={styles.supportRow}>
        <span>Need help?</span>
        <button type="button" onClick={(e) => e.preventDefault()}>
          Contact support
        </button>
      </div>

      {/* Footer */}
      <div className={styles.footerWrapper}>
        <Footer />
      </div>
    </div>
  )
}

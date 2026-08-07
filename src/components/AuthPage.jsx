import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import appLogo from '../assets/app1.png'
import { useToast } from '../context/ToastContext'
import API_BASE_URL from '../config'
import './AuthPage.css'

const authModes = {
  login: {
    title: 'Welcome Back 👋',
    subtitle: 'Chat. Connect. Enjoy.',
    buttonLabel: 'Login',
    switchText: "Don't have an account?",
    switchLink: '/signup',
    switchLabel: 'Sign Up',
forgotText: 'Forgot Password?',
    forgotLink: '/reset-password',
    fields: [
      { label: 'Email', type: 'email', placeholder: 'name@example.com', icon: 'mail' },
      { label: 'Password', type: 'password', placeholder: 'Enter your password', icon: 'lock' },
    ],
  },
  signup: {
    title: 'Create Your Account',
    subtitle: 'Start the next chapter with Pingo.',
    buttonLabel: 'Create Account',
    switchText: 'Already have an account?',
    switchLink: '/login',
    switchLabel: 'Login',
    fields: [
      { label: 'Full Name', type: 'text', placeholder: 'Alex Morgan', icon: 'person' },
      { label: 'Username', type: 'text', placeholder: 'alexpingo', icon: 'at' },
      { label: 'Email', type: 'email', placeholder: 'name@example.com', icon: 'mail' },
      { label: 'Phone Number', type: 'tel', placeholder: '+1 234 567 890', icon: 'phone' },
      { label: 'Password', type: 'password', placeholder: 'Create a strong password', icon: 'lock' },
      { label: 'Confirm Password', type: 'password', placeholder: 'Repeat your password', icon: 'lock' },
    ],
  },
}

function PenguinMascot() {
  return (
    <div className="mascot-wrap" aria-hidden="true">
      <img src={appLogo} alt="Pingo logo" className="mascot-logo" />
    </div>
  )
}

function Icon({ name }) {
  switch (name) {
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 2 8 5 8-5" />
        </svg>
      )
    case 'lock':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="10" width="14" height="10" rx="2" />
          <path d="M8 10V8a4 4 0 1 1 8 0v2" />
        </svg>
      )
    case 'person':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 19c1.5-3 4.5-4 7-4s5.5 1 7 4" />
        </svg>
      )
    case 'at':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 10a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z" />
          <path d="M12 14c-4 0-7 2-7 5" />
          <path d="M19 13v1a7 7 0 0 1-14 0v-1" />
        </svg>
      )
    case 'phone':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 3h4l2 5-2 2a15 15 0 0 0 5 5l2-2 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" />
        </svg>
      )
    default:
      return null
  }
}

function SocialButton({ label, icon }) {
  return (
    <button type="button" className="social-btn">
      <span className="social-icon">{icon}</span>
      <span>{label}</span>
    </button>
  )
}

export default function AuthPage({ mode }) {
  const navigate = useNavigate()
  const toast = useToast()
  const config = authModes[mode]
  const initialValues = useMemo(
    () =>
      config.fields.reduce((acc, field) => {
        acc[field.label] = ''
        return acc
      }, {}),
    [config.fields]
  )

  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setValues(initialValues)
    setError('')
  }, [initialValues])

  const handleChange = (label, nextValue) => {
    setValues((current) => ({ ...current, [label]: nextValue }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (mode === 'signup' && values['Password'] !== values['Confirm Password']) {
      setError('Passwords do not match.')
      return
    }

    const payload = {
      fullName: values['Full Name'],
      username: values['Username'],
      email: values['Email'],
      phone: values['Phone Number'],
      password: values['Password'],
    }

const endpoint = `${API_BASE_URL}${mode === 'login' ? '/api/login' : '/api/signup'}`
    setLoading(true)

    console.log(`[Auth] ${mode} -> ${endpoint}`)

    try {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 15000)

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })
      clearTimeout(timeout)

      console.log(`[Auth] Response status: ${response.status}`)

      let result = null
      try {
        result = await response.json()
      } catch {
        result = {}
      }

      if (!response.ok) {
        console.warn(`[Auth] Server error:`, result)
        setError(result.error || `Server error (HTTP ${response.status}). Please try again.`)
        setLoading(false)
        return
      }

      localStorage.setItem('pingo_user', JSON.stringify(result.user))
      toast(mode === 'login' ? 'Welcome back!' : 'Account created successfully!', 'success')
      navigate('/profile')
    } catch (error) {
      console.error(`[Auth] Network error:`, error)
      const isTimeout = error && error.name === 'AbortError'
      setError(
        isTimeout
          ? 'Request timed out. Check that the server is running and reachable.'
          : 'Unable to reach the server at ' +
              API_BASE_URL +
              '. Please verify the server is running and accessible from this device.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-wave wave-1" />
      <div className="bg-wave wave-2" />
      <div className="floating-bubble bubble-1" />
      <div className="floating-bubble bubble-2" />
      <div className="floating-bubble bubble-3" />

      <div className="auth-card">
        <div className="auth-hero">
          <div className="brand-row">
            <div className="brand-pill brand-pill-image">
              <img src={appLogo} alt="Pingo logo" />
            </div>
            <div className="brand-dot" />
          </div>
          <PenguinMascot />
          <div className="hero-copy">
            <h1>{config.title}</h1>
            <p>{config.subtitle}</p>
          </div>
        </div>

        <div className="auth-panel">
          <div className="auth-form-card">
            <form className="auth-form" onSubmit={handleSubmit}>
              {config.fields.map((field) => (
                <label key={field.label} className="field">
                  <span>{field.label}</span>
                  <div className="input-wrap">
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={values[field.label]}
                      onChange={(event) => handleChange(field.label, event.target.value)}
                      required
                    />
                    <Icon name={field.icon} />
                  </div>
                </label>
              ))}

<div className="helper-row">
                {config.forgotLink ? (
                  <Link to={config.forgotLink}>{config.forgotText}</Link>
                ) : (
                  <span />
                )}
              </div>

              {error ? <div className="form-error">{error}</div> : null}

              <button type="submit" className="primary-btn" disabled={loading}>
                {loading ? 'Please wait...' : config.buttonLabel}
              </button>

              <div className="divider">
                <span>Continue with</span>
              </div>

              <div className="social-row">
                <SocialButton label="Google" icon="G" />
                <SocialButton label="Apple" icon="" />
                <SocialButton label="Facebook" icon="f" />
              </div>

              <div className="form-footer">
                <span>{config.switchText}</span>
                <Link to={config.switchLink}>{config.switchLabel}</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

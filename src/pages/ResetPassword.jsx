import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/forms.css'

export default function ResetPassword() {
  const navigate = useNavigate()
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) {
      toast('Please enter your email', 'error')
      return
    }
    setSent(true)
    toast('Password reset link sent!', 'success')
  }

  return (
    <div className="screen">
      <div className="screen-phone-frame screen-enter">
        <header className="screen-header">
          <div className="screen-header-left">
            <button className="back-btn" onClick={() => navigate(-1)} aria-label="Back">
              <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <div>
              <h1>Reset Password</h1>
              <p>We'll email you a reset link</p>
            </div>
          </div>
        </header>

        {sent ? (
          <div className="empty-state" style={{ marginTop: 20 }}>
            <svg viewBox="0 0 24 24"><path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm1 2 7 5 7-5" /></svg>
            <p>Check your inbox for a password reset link.</p>
            <button type="button" className="form-btn primary" onClick={() => navigate('/login')}>Back to Login</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="form-actions">
              <button type="button" className="form-btn secondary" onClick={() => navigate(-1)}>Cancel</button>
              <button type="submit" className="form-btn primary">Send Reset Link</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

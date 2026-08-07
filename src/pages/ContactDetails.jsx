import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/forms.css'

export default function ContactDetails() {
  const navigate = useNavigate()
  const toast = useToast()
  const [muted, setMuted] = useState(false)

  return (
    <div className="screen">
      <div className="screen-phone-frame screen-enter">
        <header className="screen-header">
          <div className="screen-header-left">
            <button className="back-btn" onClick={() => navigate(-1)} aria-label="Back">
              <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <div>
              <h1>Contact Details</h1>
              <p>Rohan Verma</p>
            </div>
          </div>
        </header>

        <div className="contact-hero">
          <div className="big-avatar">RV</div>
          <h2>Rohan Verma</h2>
          <p className="contact-tag">Online · last seen just now</p>
        </div>

        <div className="form-group">
          <label className="form-label">Phone</label>
          <div className="form-input">+91 98765 43210</div>
        </div>
        <div className="form-group">
          <label className="form-label">Bio</label>
          <div className="form-input">Dream. Code. Achieve. 💙</div>
        </div>

        <div className="contact-actions">
          <button type="button" className="contact-action" onClick={() => { toast('Starting voice call...', 'info'); navigate('/calls') }}>
            <span className="contact-action-icon voice">📞</span>
            <span>Call</span>
          </button>
          <button type="button" className="contact-action" onClick={() => { toast('Starting video call...', 'info'); navigate('/calls') }}>
            <span className="contact-action-icon video">📹</span>
            <span>Video</span>
          </button>
          <button type="button" className="contact-action" onClick={() => { toast('Opening chat'); navigate('/chat') }}>
            <span className="contact-action-icon chat">💬</span>
            <span>Chat</span>
          </button>
        </div>

        <div className="list-card" style={{ marginTop: 16 }}>
          <button type="button" className="list-row" onClick={() => { setMuted((m) => !m); toast(muted ? 'Unmuted' : 'Muted') }}>
            <div className="list-row-copy"><strong>Mute Notifications</strong><span>Stop message pings</span></div>
            <button type="button" className={`toggle ${muted ? 'on' : ''}`} onClick={(e) => { e.stopPropagation(); setMuted((m) => !m) }} aria-label="Mute" />
          </button>
          <button type="button" className="list-row last" onClick={() => { toast('Contact blocked') }}>
            <div className="list-row-copy"><strong style={{ color: '#ef4444' }}>Block Contact</strong><span>You won't receive messages</span></div>
          </button>
        </div>
      </div>
    </div>
  )
}

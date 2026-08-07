import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/forms.css'

export default function CallDetails() {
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
              <h1>Call Details</h1>
              <p>Rohan Verma</p>
            </div>
          </div>
        </header>

        <div className="contact-hero">
          <div className="big-avatar">RV</div>
          <h2>Rohan Verma</h2>
          <p className="contact-tag">Video call · Today, 10:30 AM</p>
        </div>

        <div className="call-stats">
          <div className="call-stat">
            <strong>12:45</strong>
            <span>Total Duration</span>
          </div>
          <div className="call-stat">
            <strong>3</strong>
            <span>Calls</span>
          </div>
        </div>

        <div className="list-card">
          <button type="button" className="list-row" onClick={() => { setMuted((m) => !m); toast(muted ? 'Unmuted' : 'Muted') }}>
            <div className="list-row-copy"><strong>Mute Notifications</strong><span>Stop call notifications</span></div>
            <span className={`toggle ${muted ? 'on' : ''}`} />
          </button>
          <button type="button" className="list-row" onClick={() => { toast('Call logs cleared') }}>
            <div className="list-row-copy"><strong style={{ color: '#ef4444' }}>Clear Call Log</strong><span>Remove call history</span></div>
          </button>
        </div>

        <button type="button" className="form-btn primary" onClick={() => { toast('Calling Rohan...', 'info'); navigate('/calls') }}>
          Call Again
        </button>
      </div>
    </div>
  )
}

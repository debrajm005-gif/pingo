import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/secondary.css'

export default function Privacy() {
  const navigate = useNavigate()
  const toast = useToast()
  const [lastSeen, setLastSeen] = useState('Everyone')
  const [readReceipts, setReadReceipts] = useState(true)

  const options = ['Everyone', 'My Contacts', 'Nobody']

  return (
    <div className="screen">
      <div className="screen-phone-frame screen-enter">
        <header className="screen-header">
          <div className="screen-header-left">
            <button className="back-btn" onClick={() => navigate(-1)} aria-label="Back">
              <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <div>
              <h1>Privacy & Security</h1>
              <p>Control who sees your info</p>
            </div>
          </div>
        </header>

        <p className="section-label">Who can see my info</p>
        <div className="list-card">
          {options.map((opt, i) => (
            <button key={opt} type="button" className={`list-row ${i === options.length - 1 ? 'last' : ''}`} onClick={() => { setLastSeen(opt); toast(`Last seen set to ${opt}`) }}>
              <div className="list-row-copy"><strong>Last seen & online</strong><span>{opt}</span></div>
              {lastSeen === opt ? <span className="selected-check">✓</span> : <svg viewBox="0 0 24 24" className="list-chevron"><path d="m9 6 6 6-6 6" /></svg>}
            </button>
          ))}
        </div>

        <p className="section-label">Security</p>
        <div className="list-card">
          <button type="button" className="list-row" onClick={() => { setReadReceipts((r) => !r); toast(readReceipts ? 'Read receipts off' : 'Read receipts on') }}>
            <div className="list-row-copy"><strong>Read Receipts</strong><span>Send and receive read receipts</span></div>
            <span className={`toggle ${readReceipts ? 'on' : ''}`} />
          </button>
          <button type="button" className="list-row last" onClick={() => { toast('Your account is protected') }}>
            <div className="list-row-copy"><strong>Two-Step Verification</strong><span>Add an extra layer of security</span></div>
            <svg viewBox="0 0 24 24" className="list-chevron"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </div>
  )
}

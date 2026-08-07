import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import './Calls.css'

const callHistory = [
  { id: 1, name: 'Rohan Verma', type: 'video', direction: 'out', time: 'Today, 10:30 AM', duration: '12:45', initials: 'RV' },
  { id: 2, name: 'Ankita Sharma', type: 'voice', direction: 'in', time: 'Today, 9:45 AM', duration: '04:12', initials: 'AS' },
  { id: 3, name: 'Sneha Patel', type: 'voice', direction: 'missed', time: 'Yesterday', duration: '', initials: 'SP' },
  { id: 4, name: 'College Buddies 🎓', type: 'voice', direction: 'out', time: 'Yesterday', duration: '23:08', initials: 'CB' },
]

export default function Calls() {
  const navigate = useNavigate()
  const toast = useToast()

  const startCall = (kind) => {
    toast(`Starting ${kind} call...`, 'info')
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
              <h1>Calls</h1>
              <p>Audio & Video</p>
            </div>
          </div>
          <button type="button" className="calls-new-btn" onClick={() => navigate('/calls/new')} aria-label="New call">
            <svg viewBox="0 0 24 24"><path d="M6 12h12" /><path d="M12 6v12" /></svg>
          </button>
        </header>

        <div className="calls-actions">
          <button type="button" className="call-action" onClick={() => startCall('voice')}>
            <span className="call-action-icon voice">
              <svg viewBox="0 0 24 24"><path d="M7 4h4l2 5-2 2a14 14 0 0 0 5 5l2-2 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" /></svg>
            </span>
            <span>Voice Call</span>
          </button>
          <button type="button" className="call-action" onClick={() => startCall('video')}>
            <span className="call-action-icon video">
              <svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" /></svg>
            </span>
            <span>Video Call</span>
          </button>
        </div>

        <div className="card">
          <div className="calls-heading">
            <h3>Recent</h3>
          </div>
          {callHistory.map((call) => (
            <Link key={call.id} to={`/calls/${call.id}`} className="chat-item">
              <div className="calls-avatar">
                <span>{call.initials}</span>
              </div>
              <div className="chat-meta">
                <div className="chat-name-row">
                  <strong>{call.name}</strong>
                  <span className="chat-time">{call.time}</span>
                </div>
                <div className="chat-preview-row">
                  <p className="call-direction">
                    {call.direction === 'out' ? <span className="call-arrow">↑</span> : call.direction === 'in' ? <span className="call-arrow">↓</span> : <span className="call-arrow missed">↺</span>}
                    {call.direction === 'missed' ? 'Missed call' : call.type === 'video' ? 'Video call' : 'Voice call'}
                    {call.duration ? ` · ${call.duration}` : ''}
                  </p>
                </div>
              </div>
              <button type="button" className="call-cb-btn" onClick={(e) => { e.preventDefault(); startCall(call.type) }} aria-label={`Call ${call.name}`}>
                <svg viewBox="0 0 24 24"><path d="M7 4h4l2 5-2 2a14 14 0 0 0 5 5l2-2 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" /></svg>
              </button>
            </Link>
          ))}
        </div>

        <BottomNav />
      </div>
    </div>
  )
}

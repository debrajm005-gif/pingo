import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/forms.css'

const members = [
  { name: 'Arjun Mehta', role: 'Admin', initials: 'AM' },
  { name: 'Priya Nair', role: 'Member', initials: 'PN' },
  { name: 'Rahul Sharma', role: 'Member', initials: 'RS' },
  { name: 'Kavya Iyer', role: 'Member', initials: 'KI' },
]

export default function GroupSettings() {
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
              <h1>Group Settings</h1>
              <p>College Buddies 🎓</p>
            </div>
          </div>
        </header>

        <div className="contact-hero">
          <div className="big-avatar">CB</div>
          <h2>College Buddies 🎓</h2>
          <p className="contact-tag">42 members · 3 admins</p>
        </div>

        <div className="form-group">
          <label className="form-label">Group Name</label>
          <input className="form-input" defaultValue="College Buddies 🎓" />
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea className="form-input" defaultValue="Study group for our college batch. Share notes, assignments and updates!" />
        </div>

        <div className="list-card">
          <button type="button" className="list-row" onClick={() => { setMuted((m) => !m); toast(muted ? 'Unmuted' : 'Muted') }}>
            <div className="list-row-copy"><strong>Mute Notifications</strong><span>Stop group pings</span></div>
            <span className={`toggle ${muted ? 'on' : ''}`} />
          </button>
          <button type="button" className="list-row" onClick={() => { toast('Group shared link copied') }}>
            <div className="list-row-copy"><strong>Invite Members</strong><span>Share invite link</span></div>
            <svg viewBox="0 0 24 24" className="list-chevron"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          <button type="button" className="list-row last" onClick={() => { toast('Group deleted') }}>
            <div className="list-row-copy"><strong style={{ color: '#ef4444' }}>Delete Group</strong><span>Permanently remove group</span></div>
          </button>
        </div>

        <p className="section-label">Members ({members.length})</p>
        <div className="list-card">
          {members.map((m, i) => (
            <div key={m.name} className={`list-row ${i === members.length - 1 ? 'last' : ''}`}>
              <div className="search-avatar">{m.initials}</div>
              <div className="list-row-copy"><strong>{m.name}</strong><span>{m.role}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

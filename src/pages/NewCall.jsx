import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/secondary.css'

const contacts = [
  { name: 'Rohan Verma', tag: 'Online', initials: 'RV' },
  { name: 'Ankita Sharma', tag: 'Online', initials: 'AS' },
  { name: 'Sneha Patel', tag: 'Last seen 2h ago', initials: 'SP' },
  { name: 'Arjun Mehta', tag: 'Online', initials: 'AM' },
]

export default function NewCall() {
  const navigate = useNavigate()
  const toast = useToast()
  const [type, setType] = useState('voice')
  const [query, setQuery] = useState('')

  const filtered = contacts.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))

  const startCall = (name) => {
    toast(`${type === 'voice' ? 'Voice' : 'Video'} call to ${name}...`, 'info')
    navigate('/calls')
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
              <h1>New Call</h1>
              <p>Select a contact</p>
            </div>
          </div>
        </header>

        <div className="call-type-toggle">
          <button type="button" className={type === 'voice' ? 'active' : ''} onClick={() => setType('voice')}>📞 Voice</button>
          <button type="button" className={type === 'video' ? 'active' : ''} onClick={() => setType('video')}>📹 Video</button>
        </div>

        <div className="search-bar">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></svg>
          <input type="text" placeholder="Search contacts..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>

        <div className="list-card">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></svg>
              <p>No contacts found</p>
            </div>
          ) : (
            filtered.map((c, i) => (
              <button key={c.name} type="button" className={`list-row ${i === filtered.length - 1 ? 'last' : ''}`} onClick={() => startCall(c.name)}>
                <div className="search-avatar">{c.initials}</div>
                <div className="list-row-copy"><strong>{c.name}</strong><span>{c.tag}</span></div>
                <button type="button" className="call-row-btn" onClick={(e) => { e.stopPropagation(); startCall(c.name) }} aria-label={`Call ${c.name}`}>
                  {type === 'voice' ? '📞' : '📹'}
                </button>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

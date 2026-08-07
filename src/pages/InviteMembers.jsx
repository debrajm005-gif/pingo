import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/secondary.css'

const contacts = [
  { name: 'Rohan Verma', tag: 'Online', initials: 'RV' },
  { name: 'Sneha Patel', tag: 'Last seen 2h ago', initials: 'SP' },
  { name: 'Priya Nair', tag: 'Last seen yesterday', initials: 'PN' },
  { name: 'Kavya Iyer', tag: 'Online', initials: 'KI' },
]

export default function InviteMembers() {
  const navigate = useNavigate()
  const toast = useToast()
  const [selected, setSelected] = useState([])

  const toggleSelect = (name) => {
    setSelected((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]))
  }

  const handleInvite = () => {
    if (!selected.length) {
      toast('Select at least one member', 'error')
      return
    }
    toast(`${selected.length} member(s) invited`, 'success')
    navigate('/groups')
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
              <h1>Invite Members</h1>
              <p>Select people to add</p>
            </div>
          </div>
        </header>

        <div className="list-card">
          {contacts.map((c, i) => {
            const isSelected = selected.includes(c.name)
            return (
              <button key={c.name} type="button" className={`list-row ${i === contacts.length - 1 ? 'last' : ''}`} onClick={() => toggleSelect(c.name)}>
                <div className="search-avatar">{c.initials}</div>
                <div className="list-row-copy"><strong>{c.name}</strong><span>{c.tag}</span></div>
                <span className={`invite-check ${isSelected ? 'on' : ''}`}>{isSelected ? '✓' : ''}</span>
              </button>
            )
          })}
        </div>

        <button type="button" className="form-btn primary" onClick={handleInvite}>
          Invite {selected.length ? `(${selected.length})` : ''}
        </button>
      </div>
    </div>
  )
}

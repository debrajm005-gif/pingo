import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import './Groups.css'

const initialGroups = [
  { id: 1, name: 'College Buddies 🎓', memberCount: 42, lastMsg: 'Arjun: Notes uploaded in group', unread: 5, initials: 'CB', color: 'blue' },
  { id: 2, name: 'Family 💛', memberCount: 18, lastMsg: 'Mom: Dinner at 8?', unread: 0, initials: 'FA', color: 'green' },
  { id: 3, name: 'Weekend Trip 🏕️', memberCount: 12, lastMsg: 'Rahul: I booked the cabin', unread: 2, initials: 'WT', color: 'purple' },
  { id: 4, name: 'Work Project 🔥', memberCount: 25, lastMsg: 'Priya: Pushed the latest build', unread: 0, initials: 'WP', color: 'orange' },
]

export default function Groups() {
  const navigate = useNavigate()
  const toast = useToast()
  const [groups, setGroups] = useState(initialGroups)
  const [query, setQuery] = useState('')

  const filtered = groups.filter((g) => g.name.toLowerCase().includes(query.toLowerCase()))

  const handleCreate = () => {
    toast('Opening create group...', 'info')
    navigate('/groups/create')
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
              <h1>Groups</h1>
              <p>Stay connected</p>
            </div>
          </div>
          <button type="button" className="groups-create-btn" onClick={handleCreate} aria-label="Create group">
            <svg viewBox="0 0 24 24"><path d="M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 2c-2.3 0-4 1.5-4 3.5V17h8v-1.5C12 13.5 10.3 12 8 12Zm8 0c-2.3 0-4 1.5-4 3.5V17h8v-1.5C20 13.5 18.3 12 16 12Z" /><path d="M19 5v6M16 8h6" /></svg>
          </button>
        </header>

        <div className="search-bar">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></svg>
          <input
            type="text"
            placeholder="Search groups..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="card chat-list">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <svg viewBox="0 0 24 24"><path d="M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 2c-2.3 0-4 1.5-4 3.5V17h8v-1.5C12 13.5 10.3 12 8 12Zm8 0c-2.3 0-4 1.5-4 3.5V17h8v-1.5C20 13.5 18.3 12 16 12Z" /></svg>
              <p>No groups found</p>
            </div>
          ) : (
            filtered.map((group) => (
              <Link key={group.id} to={`/groups/${group.id}`} className="chat-item">
                <div className={`chat-avatar group-color-${group.color}`}>
                  <span>{group.initials}</span>
                </div>
                <div className="chat-meta">
                  <div className="chat-name-row">
                    <strong>{group.name}</strong>
                    <span className="chat-time">{group.unread ? `${group.unread} new` : ''}</span>
                  </div>
                  <div className="chat-preview-row">
                    <p>{group.lastMsg}</p>
                    {group.unread ? <span className="chat-badge">{group.unread}</span> : null}
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        <BottomNav />
      </div>
    </div>
  )
}

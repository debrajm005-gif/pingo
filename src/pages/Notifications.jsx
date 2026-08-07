import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/secondary.css'

const notifications = [
  { id: 1, title: 'New message from Rohan', desc: 'Hey! Are we meeting today?', time: '2m ago', type: 'chat' },
  { id: 2, title: 'Rohan mentioned you in College Buddies', desc: 'Check out the group chat', time: '1h ago', type: 'mention' },
  { id: 3, title: 'Ankita accepted your friend request', desc: 'Say hi to Ankita', time: '3h ago', type: 'friend' },
  { id: 4, title: 'Missed call from Sneha', desc: 'Voice call · 30s', time: 'Yesterday', type: 'call' },
]

export default function Notifications() {
  const navigate = useNavigate()
  const toast = useToast()
  const [items, setItems] = useState(notifications)

  const clearAll = () => {
    setItems([])
    toast('All notifications cleared')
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
              <h1>Notifications</h1>
              <p>Stay up to date</p>
            </div>
          </div>
          {items.length ? (
            <button type="button" className="clear-btn" onClick={clearAll}>Clear all</button>
          ) : null}
        </header>

        <div className="list-card">
          {items.length === 0 ? (
            <div className="empty-state">
              <svg viewBox="0 0 24 24"><path d="M12 3a4 4 0 0 0-4 4v2.6c0 .7-.2 1.4-.6 2L6 13v1h12v-1l-1.4-1.4a3.5 3.5 0 0 1-.6-2V7a4 4 0 0 0-4-4Z" /><path d="M10 18a2 2 0 0 0 4 0" /></svg>
              <p>No notifications</p>
            </div>
          ) : (
            items.map((n, i) => (
              <button key={n.id} type="button" className={`list-row ${i === items.length - 1 ? 'last' : ''}`} onClick={() => { toast(`Opened: ${n.title}`); navigate('/chat') }}>
                <div className={`notif-icon ${n.type}`}>
                  {n.type === 'chat' ? '💬' : n.type === 'mention' ? '@' : n.type === 'friend' ? '👤' : '📞'}
                </div>
                <div className="list-row-copy">
                  <strong>{n.title}</strong>
                  <span>{n.desc} · {n.time}</span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

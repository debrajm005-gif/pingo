import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/secondary.css'

const people = [
  { name: 'Rohan Verma', username: '@rohan', initials: 'RV' },
  { name: 'Ankita Sharma', username: '@ankita', initials: 'AS' },
  { name: 'Sneha Patel', username: '@sneha', initials: 'SP' },
  { name: 'Arjun Mehta', username: '@arjun', initials: 'AM' },
  { name: 'Priya Nair', username: '@priya', initials: 'PN' },
]

export default function Search() {
  const navigate = useNavigate()
  const toast = useToast()
  const [query, setQuery] = useState('')

  const results = people.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.username.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="screen">
      <div className="screen-phone-frame screen-enter">
        <header className="screen-header">
          <div className="screen-header-left">
            <button className="back-btn" onClick={() => navigate(-1)} aria-label="Back">
              <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <div>
              <h1>Search</h1>
              <p>Find people, chats and groups</p>
            </div>
          </div>
        </header>

        <div className="search-bar">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></svg>
          <input type="text" placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} autoFocus />
        </div>

        <div className="list-card">
          {results.length === 0 ? (
            <div className="empty-state">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></svg>
              <p>No results found</p>
            </div>
          ) : (
            results.map((person, i) => (
              <button key={person.name} type="button" className={`list-row ${i === results.length - 1 ? 'last' : ''}`} onClick={() => { toast(`Opened ${person.name}`); navigate('/chat') }}>
                <div className="search-avatar">{person.initials}</div>
                <div className="list-row-copy">
                  <strong>{person.name}</strong>
                  <span>{person.username}</span>
                </div>
                <svg viewBox="0 0 24 24" className="list-chevron"><path d="m9 6 6 6-6 6" /></svg>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

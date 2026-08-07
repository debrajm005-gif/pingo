import { Link, useLocation } from 'react-router-dom'
import './BottomNav.css'

const items = [
  { to: '/home', label: 'Home', icon: 'home' },
  { to: '/chat', label: 'Chat', icon: 'chat' },
  { to: '/groups', label: 'Groups', icon: 'groups' },
  { to: '/calls', label: 'Calls', icon: 'calls' },
  { to: '/profile', label: 'Profile', icon: 'profile' },
]

function Icon({ name }) {
  switch (name) {
    case 'home':
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1Z" /></svg>
    case 'chat':
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-3 3V7a2 2 0 0 1 2-2Z" /></svg>
    case 'groups':
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 2c-2.3 0-4 1.5-4 3.5V17h8v-1.5C12 13.5 10.3 12 8 12Zm8 0c-2.3 0-4 1.5-4 3.5V17h8v-1.5C20 13.5 18.3 12 16 12Z" /></svg>
    case 'calls':
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h4l2 5-2 2a14 14 0 0 0 5 5l2-2 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" /></svg>
    case 'profile':
      return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M5 19c1.5-3 4.5-4 7-4s5.5 1 7 4" /></svg>
    default:
      return null
  }
}

export default function BottomNav({ className = '' }) {
  const { pathname } = useLocation()
  return (
    <nav className={`bottom-nav ${className}`}>
      {items.map((item) => {
        const active = pathname === item.to
        return (
          <Link key={item.to} to={item.to} className={`nav-item ${active ? 'active' : ''}`}>
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

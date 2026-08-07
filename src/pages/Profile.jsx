import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import appLogo from '../assets/app1.png'
import BottomNav from '../components/BottomNav'
import { useToast } from '../context/ToastContext'
import API_BASE_URL from '../config'
import './Profile.css'

export default function Profile() {
  const [user, setUser] = useState(null)
  const [statsData, setStatsData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showLogout, setShowLogout] = useState(false)
  const [showPhoto, setShowPhoto] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()

  useEffect(() => {
    const stored = localStorage.getItem('pingo_user')
    if (!stored) {
      navigate('/login')
      return
    }

    const parsed = JSON.parse(stored)
    setUser(parsed)

fetch(`${API_BASE_URL}/api/profile/${parsed.id}`)
      .then((response) => response.json())
      .then((data) => {
        if (data.error) {
          setError(data.error)
          return
        }
        setStatsData(data.stats)
      })
      .catch(() => {
        setError('Unable to load profile data.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('pingo_user')
    toast('Logged out successfully')
    navigate('/login')
  }

  const handleChangePhoto = () => {
    setShowPhoto(false)
    toast('Choose a new photo from your gallery', 'info')
  }

  const stats = statsData
    ? [
        { icon: 'chat', value: statsData.chats, label: 'Chats', color: 'blue', to: '/chat' },
        { icon: 'groups', value: statsData.groups, label: 'Groups', color: 'green', to: '/groups' },
        { icon: 'user', value: statsData.friends, label: 'Friends', color: 'purple', to: '/profile' },
        { icon: 'bookmark', value: statsData.saved, label: 'Saved', color: 'orange', to: '/profile' },
      ]
    : [
        { icon: 'chat', value: '128', label: 'Chats', color: 'blue', to: '/chat' },
        { icon: 'groups', value: '24', label: 'Groups', color: 'green', to: '/groups' },
        { icon: 'user', value: '356', label: 'Friends', color: 'purple', to: '/profile' },
        { icon: 'bookmark', value: '89', label: 'Saved', color: 'orange', to: '/profile' },
      ]

  const settingsRows = [
    { title: 'Account', subtitle: 'Edit your personal information', icon: 'user', to: '/edit-profile' },
    { title: 'Privacy & Security', subtitle: 'Manage your privacy settings', icon: 'lock', to: '/privacy' },
    { title: 'Notifications', subtitle: 'Manage notification preferences', icon: 'bell', to: '/notifications' },
    { title: 'Appearance', subtitle: 'Choose theme and app appearance', icon: 'moon', to: '/settings' },
    { title: 'Data & Storage', subtitle: 'Manage storage and data usage', icon: 'cloud', to: '/settings' },
    { title: 'Help & Support', subtitle: 'Get help and contact support', icon: 'help', to: '/help' },
    { title: 'About Pingo', subtitle: 'Version 1.0.0', icon: 'info', to: '/settings' },
  ]

  return (
    <div className="profile-screen">
      <div className="phone-frame profile-phone-frame screen-enter">
        <header className="profile-header">
          <div>
            <h1>Profile</h1>
            <p>Manage your account</p>
          </div>
          <button type="button" className="profile-settings-btn" onClick={() => navigate('/settings')} aria-label="Settings">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <path d="M19 12a7 7 0 0 0-.1-1.1l2-1.5-2-3.4-2.5 1a7 7 0 0 0-1.9-1.1L14 2h-4l-.5 2.9a7 7 0 0 0-1.9 1.1l-2.5-1-2 3.4 2 1.5A7 7 0 0 0 5 12a7 7 0 0 0 .1 1.1l-2 1.5 2 3.4 2.5-1a7 7 0 0 0 1.9 1.1L10 22h4l.5-2.9a7 7 0 0 0 1.9-1.1l2.5 1 2-3.4-2-1.5c.1-.3.1-.7.1-1.1Z" />
            </svg>
          </button>
        </header>

        {error ? <div className="profile-error">{error}</div> : null}

        <section className="profile-card">
          <div className="profile-avatar-wrap" onClick={() => setShowPhoto(true)} style={{ cursor: 'pointer' }}>
            <img src={appLogo} alt={user?.fullName || 'Profile avatar'} className="profile-avatar" />
            <span className="profile-online-dot" />
          </div>
          <h2>{loading ? 'Loading...' : user?.fullName || 'Pingo User'}</h2>
          <p className="profile-username">
            {loading ? '@loading' : user ? `@${user.username}` : '@pingo'}
          </p>
          <p className="profile-bio">{user?.bio || 'Dream. Code. Achieve. 💙'}</p>
          <button type="button" className="edit-profile-btn" onClick={() => navigate('/edit-profile')}>
            Edit Profile
          </button>
        </section>

        <section className="stats-card">
          {stats.map((stat) => (
            <div key={stat.label} className={`stat-item ${stat.color}`} onClick={() => navigate(stat.to)} style={{ cursor: 'pointer' }}>
              <div className="stat-icon">
                {stat.icon === 'chat' ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 5h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-3 3V7a2 2 0 0 1 2-2Z" />
                  </svg>
                ) : null}
                {stat.icon === 'groups' ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 2c-2.3 0-4 1.5-4 3.5V17h8v-1.5C12 13.5 10.3 12 8 12Zm8 0c-2.3 0-4 1.5-4 3.5V17h8v-1.5C20 13.5 18.3 12 16 12Z" />
                  </svg>
                ) : null}
                {stat.icon === 'user' ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 19c1.5-3 4.5-4 7-4s5.5 1 7 4" />
                  </svg>
                ) : null}
                {stat.icon === 'bookmark' ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-3-6 3V5a1 1 0 0 1 1-1Z" />
                  </svg>
                ) : null}
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </section>

        <section className="settings-card">
          {settingsRows.map((row, index) => (
            <div
              key={row.title}
              className={`settings-row ${index === settingsRows.length - 1 ? 'last' : ''}`}
              onClick={() => navigate(row.to)}
            >
              <div className="settings-left">
                <div className="settings-icon">
                  {row.icon === 'user' ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 19c1.5-3 4.5-4 7-4s5.5 1 7 4" />
                    </svg>
                  ) : null}
                  {row.icon === 'lock' ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="5" y="10" width="14" height="10" rx="2" />
                      <path d="M8 10V8a4 4 0 1 1 8 0v2" />
                    </svg>
                  ) : null}
                  {row.icon === 'bell' ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3a4 4 0 0 0-4 4v2.6c0 .7-.2 1.4-.6 2L6 13v1h12v-1l-1.4-1.4a3.5 3.5 0 0 1-.6-2V7a4 4 0 0 0-4-4Z" />
                      <path d="M10 18a2 2 0 0 0 4 0" />
                    </svg>
                  ) : null}
                  {row.icon === 'moon' ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M21 13.8A9 9 0 1 1 10.2 3a7 7 0 0 0 10.8 10.8Z" />
                    </svg>
                  ) : null}
                  {row.icon === 'cloud' ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 18a4 4 0 0 1-1-7.8 5.5 5.5 0 0 1 10.8 1.3A4.5 4.5 0 0 1 17 18Z" />
                    </svg>
                  ) : null}
                  {row.icon === 'help' ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 18h.01" />
                      <path d="M9.3 8.3A3.5 3.5 0 0 1 15 8a3.3 3.3 0 0 1-1 2.5c-.8.7-1 1-1 2.1v.4" />
                    </svg>
                  ) : null}
                  {row.icon === 'info' ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 10v5" />
                      <path d="M12 7h.01" />
                    </svg>
                  ) : null}
                </div>
                <div className="settings-copy">
                  <strong>{row.title}</strong>
                  <span>{row.subtitle}</span>
                </div>
              </div>
              <svg viewBox="0 0 24 24" className="settings-chevron" aria-hidden="true">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </div>
          ))}
        </section>

        <section className="logout-card" onClick={() => setShowLogout(true)}>
          <div className="settings-left">
            <div className="settings-icon danger-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5h6a2 2 0 0 1 2 2v1h2v2h-2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8H5V7h2V7a2 2 0 0 1 2-2Z" />
              </svg>
            </div>
            <div className="settings-copy">
              <strong>Logout</strong>
              <span>Sign out from your account</span>
            </div>
          </div>
          <svg viewBox="0 0 24 24" className="settings-chevron danger" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </section>

        <BottomNav />

        {showLogout ? (
          <div className="modal-overlay" onClick={() => setShowLogout(false)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <h3>Logout</h3>
              <p>Are you sure you want to log out of Pingo?</p>
              <div className="modal-actions">
                <button type="button" className="modal-btn secondary" onClick={() => setShowLogout(false)}>Cancel</button>
                <button type="button" className="modal-btn danger" onClick={handleLogout}>Logout</button>
              </div>
            </div>
          </div>
        ) : null}

        {showPhoto ? (
          <div className="modal-overlay" onClick={() => setShowPhoto(false)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <img src={appLogo} alt="Profile preview" className="photo-preview" />
              <h3>Profile Photo</h3>
              <p>View or update your profile photo.</p>
              <div className="modal-actions">
                <button type="button" className="modal-btn secondary" onClick={() => setShowPhoto(false)}>Close</button>
                <button type="button" className="modal-btn primary" onClick={handleChangePhoto}>Change Photo</button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

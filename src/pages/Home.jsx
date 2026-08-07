import { Link } from 'react-router-dom'
import appLogo from '../assets/app1.png'
import BottomNav from '../components/BottomNav'
import './Home.css'

export default function Home() {
  const quickActions = [
    { label: 'Chats', subtitle: 'Recent messages', icon: 'chat', accent: 'blue', badge: '3', to: '/chat' },
    { label: 'Groups', subtitle: 'Stay connected', icon: 'groups', accent: 'purple', to: '/groups' },
    { label: 'Friends', subtitle: 'Find friends', icon: 'heart', accent: 'pink', to: '/profile' },
    { label: 'Calls', subtitle: 'Audio & Video', icon: 'calls', accent: 'green', to: '/calls' },
  ]

  const stories = [
    { name: 'Create Story', create: true },
    { name: 'Ankita', initials: 'A', online: true },
    { name: 'Rohan', initials: 'R', online: true },
    { name: 'Sneha', initials: 'S', online: true },
    { name: 'More', initials: '+', online: false },
  ]

  const recentChats = [
    { name: 'Rohan Verma', preview: 'Hey! Are we meeting today? 😊', time: '10:30 AM', unread: 2, online: true, initials: 'RV' },
    { name: 'Ankita Sharma', preview: 'Sure! See you soon 🎉', time: '9:45 AM', unread: 1, online: true, initials: 'AS' },
    { name: 'College Buddies 🎓', preview: 'Arjun: Notes uploaded in group', time: 'Yesterday', muted: true, initials: 'CB' },
    { name: 'Sneha Patel', preview: 'Thanks a lot! 💙', time: 'Yesterday', online: false, initials: 'SP' },
  ]

  return (
    <div className="home-screen">
      <div className="phone-frame screen-enter">
        <header className="home-header">
          <div className="brand-block">
            <div className="brand-avatar">
              <img src={appLogo} alt="Pingo logo" />
            </div>
            <div>
              <h1>Pingo</h1>
              <p>Chat. Connect. Enjoy.</p>
            </div>
          </div>

          <div className="header-actions">
            <Link to="/notifications" className="icon-btn" aria-label="Notifications">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3a4 4 0 0 0-4 4v2.6c0 .7-.2 1.4-.6 2L6 13v1h12v-1l-1.4-1.4a3.5 3.5 0 0 1-.6-2V7a4 4 0 0 0-4-4Z" />
                <path d="M10 18a2 2 0 0 0 4 0" />
              </svg>
            </Link>
            <Link to="/profile" className="profile-pill" aria-label="Profile">
              <div className="profile-avatar">A</div>
              <span className="online-dot" />
            </Link>
          </div>
        </header>

        <section className="search-section">
          <Link to="/search" className="search-box">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6" />
              <path d="m20 20-4.2-4.2" />
            </svg>
            <input type="text" placeholder="Search people, chats, groups..." readOnly />
          </Link>
          <Link to="/settings" className="qr-btn" aria-label="Settings">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <path d="M19 12a7 7 0 0 0-.1-1.1l2-1.5-2-3.4-2.5 1a7 7 0 0 0-1.9-1.1L14 2h-4l-.5 2.9a7 7 0 0 0-1.9 1.1l-2.5-1-2 3.4 2 1.5A7 7 0 0 0 5 12a7 7 0 0 0 .1 1.1l-2 1.5 2 3.4 2.5-1a7 7 0 0 0 1.9 1.1L10 22h4l.5-2.9a7 7 0 0 0 1.9-1.1l2.5 1 2-3.4-2-1.5c.1-.3.1-.7.1-1.1Z" />
            </svg>
          </Link>
        </section>

        <section className="stories-section">
          <div className="stories-row">
            {stories.map((story) => (
              <div key={story.name} className={`story-item ${story.create ? 'create' : ''}`}>
                <div className={`story-avatar ${story.create ? 'create-avatar' : ''}`}>
                  <span>{story.create ? '+' : story.initials}</span>
                  {!story.create && story.online ? <span className="story-dot" /> : null}
                </div>
                <span>{story.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="quick-actions-card">
          {quickActions.map((action) => (
            <Link key={action.label} to={action.to} className={`quick-action ${action.accent}`}>
              <div className="action-icon">
                {action.icon === 'chat' ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 5h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-3 3V7a2 2 0 0 1 2-2Z" />
                  </svg>
                ) : null}
                {action.icon === 'groups' ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 2c-2.3 0-4 1.5-4 3.5V17h8v-1.5C12 13.5 10.3 12 8 12Zm8 0c-2.3 0-4 1.5-4 3.5V17h8v-1.5C20 13.5 18.3 12 16 12Z" />
                  </svg>
                ) : null}
                {action.icon === 'heart' ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 20s-6-4.2-8.2-8A4.8 4.8 0 0 1 12 6.8 4.8 4.8 0 0 1 20.2 12C18 15.8 12 20 12 20Z" />
                  </svg>
                ) : null}
                {action.icon === 'calls' ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 4h4l2 5-2 2a14 14 0 0 0 5 5l2-2 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" />
                  </svg>
                ) : null}
              </div>
              <div className="action-copy">
                <strong>{action.label}</strong>
                <span>{action.subtitle}</span>
              </div>
              {action.badge ? <span className="action-badge">{action.badge}</span> : null}
            </Link>
          ))}
        </section>

        <section className="welcome-banner">
          <div className="welcome-copy">
            <h2>Welcome to Pingo! 👋</h2>
            <p>Connect with friends and the world around you.</p>
            <button type="button" onClick={() => (window.location.hash = '#/chat')}>Explore Now <span>→</span></button>
          </div>
          <div className="welcome-illustration">
            <img src={appLogo} alt="Pingo mascot" />
          </div>
        </section>

        <section className="recent-chats">
          <div className="section-heading">
            <h3>Recent Chats</h3>
            <Link to="/chat">View All</Link>
          </div>
          <div className="chat-list">
            {recentChats.map((chat) => (
              <Link key={chat.name} to="/chat" className="chat-item">
                <div className="chat-avatar">
                  <span>{chat.initials}</span>
                  {chat.online ? <span className="story-dot" /> : null}
                </div>
                <div className="chat-meta">
                  <div className="chat-name-row">
                    <strong>{chat.name}</strong>
                    <span className="chat-time">{chat.time}</span>
                  </div>
                  <div className="chat-preview-row">
                    <p>{chat.preview}</p>
                    {chat.unread ? <span className="chat-badge">{chat.unread}</span> : null}
                    {chat.muted ? <span className="muted-icon">🔕</span> : null}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <Link to="/new-chat" className="fab" aria-label="New chat">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 12h12" />
            <path d="M12 6v12" />
          </svg>
        </Link>

        <BottomNav />
      </div>
    </div>
  )
}

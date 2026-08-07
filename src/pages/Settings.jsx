import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/secondary.css'

export default function Settings() {
  const navigate = useNavigate()
  const toast = useToast()
  const [toggles, setToggles] = useState({ darkMode: false, wifiOnly: false, readReceipts: true })

  const toggle = (key) => setToggles((prev) => ({ ...prev, [key]: !prev[key] }))

  const accountRows = [
    { title: 'Account', subtitle: 'Privacy, security, change number', icon: 'user', to: '/privacy' },
    { title: 'Privacy & Security', subtitle: 'Control who sees your info', icon: 'lock', to: '/privacy' },
    { title: 'Notifications', subtitle: 'Manage message notifications', icon: 'bell', to: '/notifications' },
  ]

  const preferenceRows = [
    { title: 'Appearance', subtitle: 'Theme and display', icon: 'moon', to: '/settings' },
    { title: 'Chats', subtitle: 'Wallpaper, chat backup', icon: 'chat', to: '/settings' },
    { title: 'Data & Storage', subtitle: 'Storage and network usage', icon: 'cloud', to: '/settings' },
  ]

  const supportRows = [
    { title: 'Help', subtitle: 'FAQs and contact support', icon: 'help', to: '/help' },
    { title: 'About Pingo', subtitle: 'Version 1.0.0', icon: 'info', to: '/settings' },
  ]

  const renderIcon = (name) => {
    const common = {
      width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': 'true',
      fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round',
    }
    switch (name) {
      case 'user': return <svg {...common}><circle cx="12" cy="8" r="4" /><path d="M5 19c1.5-3 4.5-4 7-4s5.5 1 7 4" /></svg>
      case 'lock': return <svg {...common}><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V8a4 4 0 1 1 8 0v2" /></svg>
      case 'bell': return <svg {...common}><path d="M12 3a4 4 0 0 0-4 4v2.6c0 .7-.2 1.4-.6 2L6 13v1h12v-1l-1.4-1.4a3.5 3.5 0 0 1-.6-2V7a4 4 0 0 0-4-4Z" /><path d="M10 18a2 2 0 0 0 4 0" /></svg>
      case 'moon': return <svg {...common}><path d="M21 13.8A9 9 0 1 1 10.2 3a7 7 0 0 0 10.8 10.8Z" /></svg>
      case 'chat': return <svg {...common}><path d="M7 5h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-3 3V7a2 2 0 0 1 2-2Z" /></svg>
      case 'cloud': return <svg {...common}><path d="M7 18a4 4 0 0 1-1-7.8 5.5 5.5 0 0 1 10.8 1.3A4.5 4.5 0 0 1 17 18Z" /></svg>
      case 'help': return <svg {...common}><path d="M12 18h.01" /><path d="M9.3 8.3A3.5 3.5 0 0 1 15 8a3.3 3.3 0 0 1-1 2.5c-.8.7-1 1-1 2.1v.4" /></svg>
      case 'info': return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 10v5" /><path d="M12 7h.01" /></svg>
      default: return null
    }
  }

  const renderRows = (rows) =>
    rows.map((row, i) => (
      <button key={row.title} type="button" className={`list-row ${i === rows.length - 1 ? 'last' : ''}`} onClick={() => navigate(row.to)}>
        <div className="list-row-icon">{renderIcon(row.icon)}</div>
        <div className="list-row-copy">
          <strong>{row.title}</strong>
          <span>{row.subtitle}</span>
        </div>
        <svg viewBox="0 0 24 24" className="list-chevron"><path d="m9 6 6 6-6 6" /></svg>
      </button>
    ))

  return (
    <div className="screen">
      <div className="screen-phone-frame screen-enter">
        <header className="screen-header">
          <div className="screen-header-left">
            <button className="back-btn" onClick={() => navigate(-1)} aria-label="Back">
              <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <div>
              <h1>Settings</h1>
              <p>Pingo preferences</p>
            </div>
          </div>
        </header>

        <p className="section-label">Account</p>
        <div className="list-card">{renderRows(accountRows)}</div>

        <p className="section-label">Preferences</p>
        <div className="list-card">{renderRows(preferenceRows)}</div>

        <p className="section-label">App behaviour</p>
        <div className="list-card">
          <div className="list-row">
            <div className="list-row-icon">{renderIcon('moon')}</div>
            <div className="list-row-copy"><strong>Dark Mode</strong><span>Switch to dark theme</span></div>
            <button type="button" className={`toggle ${toggles.darkMode ? 'on' : ''}`} onClick={() => { toggle('darkMode'); toast(toggles.darkMode ? 'Dark mode off' : 'Dark mode on', toggles.darkMode ? 'default' : 'success') }} aria-label="Toggle dark mode" />
          </div>
<div className="list-row">
            <div className="list-row-icon">{renderIcon('cloud')}</div>
            <div className="list-row-copy"><strong>Wi-Fi Only</strong><span>Only download over Wi-Fi</span></div>
            <button type="button" className={`toggle ${toggles.wifiOnly ? 'on' : ''}`} onClick={() => toggle('wifiOnly')} aria-label="Toggle wifi only" />
          </div>
          <div className="list-row last">
            <div className="list-row-icon">{renderIcon('chat')}</div>
            <div className="list-row-copy"><strong>Read Receipts</strong><span>Send read receipts</span></div>
            <button type="button" className={`toggle ${toggles.readReceipts ? 'on' : ''}`} onClick={() => toggle('readReceipts')} aria-label="Toggle read receipts" />
          </div>
        </div>

        <p className="section-label">Support</p>
        <div className="list-card">{renderRows(supportRows)}</div>
      </div>
    </div>
  )
}

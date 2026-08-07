import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/forms.css'
import API_BASE_URL from '../config'

export default function EditProfile() {
  const navigate = useNavigate()
  const toast = useToast()
  const stored = localStorage.getItem('pingo_user')
  const parsed = stored ? JSON.parse(stored) : null

  const [form, setForm] = useState({
    fullName: parsed?.fullName || '',
    username: parsed?.username || '',
    bio: parsed?.bio || 'Dream. Code. Achieve. 💙',
  })
  const [saving, setSaving] = useState(false)

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.fullName || !form.username) {
      toast('Please fill in all required fields', 'error')
      return
    }
    if (!parsed?.id) {
      toast('You must be logged in to edit your profile', 'error')
      return
    }

    setSaving(true)
    try {
const response = await fetch(`${API_BASE_URL}/api/profile/${parsed.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: form.fullName, username: form.username, bio: form.bio }),
      })

      const result = await response.json()
      if (!response.ok) {
        toast(result.error || 'Unable to update profile', 'error')
        setSaving(false)
        return
      }

      // Update the locally stored user with the fresh data from the DB
      localStorage.setItem('pingo_user', JSON.stringify(result.user))
      toast('Profile updated successfully', 'success')
      navigate('/profile')
    } catch {
      toast('Unable to reach the server. Please try again.', 'error')
      setSaving(false)
    }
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
              <h1>Edit Profile</h1>
              <p>Update your information</p>
            </div>
          </div>
        </header>

        <div className="big-avatar">{form.fullName ? form.fullName.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase() : 'U'}</div>

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" value={form.fullName} onChange={update('fullName')} placeholder="Your full name" />
          </div>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input className="form-input" value={form.username} onChange={update('username')} placeholder="username" />
          </div>
          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea className="form-input" value={form.bio} onChange={update('bio')} placeholder="Tell us about yourself" />
          </div>
<div className="form-actions">
            <button type="button" className="form-btn secondary" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="form-btn primary" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}

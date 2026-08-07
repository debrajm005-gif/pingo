import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import { useToast } from '../context/ToastContext'
import './Chat.css'

const initialMessages = [
  { id: 1, text: 'Hey! Are we meeting today? 😊', time: '10:30 AM', sent: false },
  { id: 2, text: 'Hey Rohan! Yes, I was thinking the same thing 🎉', time: '10:31 AM', sent: true },
  { id: 3, text: 'Great! Let\'s meet at the usual café around 4 PM?', time: '10:32 AM', sent: false },
  { id: 4, text: 'Perfect. I\'ll bring the notes for the project 📒', time: '10:33 AM', sent: true },
  { id: 5, text: 'Awesome, see you then!', time: '10:34 AM', sent: false },
  { id: 6, text: 'Sure! See you soon 🎉', time: '10:35 AM', sent: true },
]

const emojis = ['😊', '😂', '😍', '👍', '🎉', '❤️', '🔥', '🙌', '😎', '🤔', '👏', '💯']

export default function Chat() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [showEmoji, setShowEmoji] = useState(false)
  const [showAttach, setShowAttach] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()

  const handleSend = (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    const now = new Date()
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setMessages((prev) => [...prev, { id: Date.now(), text, time, sent: true }])
    setInput('')
    toast('Message sent')
  }

  const addEmoji = (emoji) => setInput((prev) => prev + emoji)

  const handleCamera = () => toast('Opening camera...', 'info')
  const handleVoice = () => toast('Voice recording started...', 'info')

  return (
    <div className="chat-screen">
      <div className="phone-frame chat-phone-frame screen-enter">
        <header className="chat-header">
          <div className="chat-header-left">
            <button type="button" className="back-btn" onClick={() => navigate(-1)} aria-label="Back">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <Link to="/contact-details" className="chat-contact">
              <div className="chat-contact-avatar">RV</div>
              <div>
                <strong>Rohan Verma</strong>
                <span className="chat-status">Online</span>
              </div>
            </Link>
          </div>
          <div className="chat-header-actions">
            <button type="button" className="chat-header-btn" onClick={handleCamera} aria-label="Camera">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="6" width="13" height="12" rx="2" />
                <path d="m16 10 5-3v10l-5-3" />
              </svg>
            </button>
            <button type="button" className="chat-header-btn" onClick={handleVoice} aria-label="Voice call">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4h4l2 5-2 2a14 14 0 0 0 5 5l2-2 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" />
              </svg>
            </button>
          </div>
        </header>

        <div className="chat-date-chip">
          <span>Today</span>
        </div>

        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message-row ${msg.sent ? 'sent' : ''}`}>
              <div className="message-bubble">
                <p>{msg.text}</p>
                <span className="message-time">{msg.time}</span>
              </div>
            </div>
          ))}
        </div>

        {showAttach ? (
          <div className="attach-options">
            <button type="button" onClick={() => { toast('Photo selected'); setShowAttach(false) }}>
              📷 <span>Photo</span>
            </button>
            <button type="button" onClick={() => { toast('Document attached'); setShowAttach(false) }}>
              📎 <span>Document</span>
            </button>
            <button type="button" onClick={() => { toast('Location shared'); setShowAttach(false) }}>
              📍 <span>Location</span>
            </button>
          </div>
        ) : null}

        {showEmoji ? (
          <div className="emoji-picker">
            {emojis.map((em) => (
              <button key={em} type="button" onClick={() => addEmoji(em)}>{em}</button>
            ))}
          </div>
        ) : null}

        <form className="chat-input-bar" onSubmit={handleSend}>
          <button type="button" className="input-icon-btn" onClick={() => setShowEmoji((v) => !v)} aria-label="Emoji">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M8.5 14.5a4 4 0 0 0 7 0" />
              <path d="M9 9h.01M15 9h.01" />
            </svg>
          </button>
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="button" className="input-icon-btn" onClick={() => setShowAttach((v) => !v)} aria-label="Attach">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 6v12M6 12h12" />
            </svg>
          </button>
          <button type="submit" className="send-btn" aria-label="Send">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12 20 4l-4 16-4-6-6-2Z" />
            </svg>
          </button>
        </form>

        <BottomNav />
      </div>
    </div>
  )
}

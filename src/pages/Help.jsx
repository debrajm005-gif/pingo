import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/ToastContext'
import '../styles/shared.css'
import '../styles/secondary.css'

const faqs = [
  { q: 'How do I start a chat?', a: 'Tap the new chat button (+) on the Home screen and select a contact.' },
  { q: 'How do I create a group?', a: 'Go to the Groups tab and tap the create (+) button in the header.' },
  { q: 'Can I change my profile photo?', a: 'Yes! Go to Profile and tap your photo to preview and change it.' },
  { q: 'How do I make a voice call?', a: 'Open a chat and tap the phone icon in the header, or use the Calls tab.' },
]

export default function Help() {
  const navigate = useNavigate()
  const toast = useToast()
  const [open, setOpen] = useState(null)

  return (
    <div className="screen">
      <div className="screen-phone-frame screen-enter">
        <header className="screen-header">
          <div className="screen-header-left">
            <button className="back-btn" onClick={() => navigate(-1)} aria-label="Back">
              <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <div>
              <h1>Help & Support</h1>
              <p>FAQs and contact</p>
            </div>
          </div>
        </header>

        <p className="section-label">Frequently Asked Questions</p>
        <div className="list-card">
          {faqs.map((faq, i) => (
            <div key={faq.q} className={`faq-item ${i === faqs.length - 1 ? 'last' : ''}`}>
              <button type="button" className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                <strong>{faq.q}</strong>
                <span className={`faq-chevron ${open === i ? 'open' : ''}`}>⌄</span>
              </button>
              {open === i ? <div className="faq-answer">{faq.a}</div> : null}
            </div>
          ))}
        </div>

        <button type="button" className="form-btn primary" style={{ marginTop: 8 }} onClick={() => { toast('Contacting support...', 'info') }}>
          Contact Support
        </button>
      </div>
    </div>
  )
}

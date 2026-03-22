import { useState } from 'react'
import './Contact.css'

/* ── Icon helpers ── */
function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}
function IconPin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}
function IconGithub() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}
function IconLinkedin() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
function IconSend() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  )
}

export default function Contact() {
  const [form,   setForm]   = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'sent'

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setStatus('sending')
    // Simulate async send
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }, 1400)
  }

  return (
    <div className="container">
      <div className="section-header">
        <span className="section-label">Get In Touch</span>
        <h2 className="section-title">Contact <span className="accent">Me</span></h2>
        <div className="section-divider" />
      </div>

      <div className="contact-layout">
        {/* ── Info column ── */}
        <div className="contact-info">
          <p className="contact-tagline">
            Have a project in mind, or just want to say hello?
            My inbox is always open.
          </p>

          <div className="contact-details">
            <div className="detail-row">
              <div className="detail-icon"><IconMail /></div>
              <div>
                <span className="detail-label">Email</span>
                <a href="mailto:rottelavishnuvardhan1@gmail.com" className="detail-value detail-link">
                  rottelavishnuvardhan1@gmail.com
                </a>
              </div>
            </div>

            <div className="detail-row">
              <div className="detail-icon"><IconPin /></div>
              <div>
                <span className="detail-label">Location</span>
                <span className="detail-value">Anantapur, India</span>
              </div>
            </div>
          </div>

          {/* Social links */}
          <div className="contact-socials">
            <span className="socials-label">Find me on</span>
            <div className="socials-row">
              <a href="https://github.com/vishnu9985" target="_blank" rel="noreferrer"
                className="social-btn">
                <IconGithub /> GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                className="social-btn">
                <IconLinkedin /> LinkedIn
              </a>
              <a href="mailto:rottelavishnuvardhan1@gmail.com" className="social-btn">
                <IconMail /> Email
              </a>
            </div>
          </div>
        </div>

        {/* ── Form ── */}
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Your Name</label>
            <input
              id="name"
              name="name"
              type="text"
              className="form-input"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              placeholder="john@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              className="form-input form-textarea"
              placeholder="Tell me about your project..."
              rows={6}
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className={`btn btn-primary submit-btn ${status === 'sending' ? 'submitting' : ''}`}
            disabled={status === 'sending'}
          >
            {status === 'sending' && <span className="spinner" />}
            {status === 'sending' && 'Sending…'}
            {status === 'sent'    && '✓ Message Sent!'}
            {!status && <><IconSend /> Send Message</>}
          </button>

          {status === 'sent' && (
            <p className="form-success">
              🎉 Thanks for reaching out! I'll get back to you within 24 hours.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}

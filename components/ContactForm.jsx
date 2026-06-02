'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: '', email: '', phoneNumber: '', subject: '', message: ''
  });
  const [status, setStatus] = useState('idle');
  const [msg, setMsg]       = useState('');

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setStatus('success');
      setMsg(data.message);
      setForm({ fullName: '', email: '', phoneNumber: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setMsg(err.message || 'Something went wrong.');
    }
  };

  return (
    <form onSubmit={submit} className="contact-form-card">
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--ink)' }}>
        Send a Message
      </h2>

      <div className="form-grid">
        {[
          { name: 'fullName',    label: 'Full Name',     type: 'text',  full: false },
          { name: 'email',       label: 'Email Address', type: 'email', full: false },
          { name: 'phoneNumber', label: 'Phone Number',  type: 'tel',   full: false },
          { name: 'subject',     label: 'Subject',       type: 'text',  full: false },
        ].map(f => (
          <div key={f.name} className={`form-field ${f.full ? 'full' : ''}`}>
            <label className="form-label">{f.label}</label>
            <input
              type={f.type} name={f.name} value={form[f.name]}
              onChange={handle} required className="form-input"
              placeholder={f.label}
            />
          </div>
        ))}

        <div className="form-field full">
          <label className="form-label">Message</label>
          <textarea
            name="message" value={form.message} onChange={handle}
            required rows={5} className="form-textarea"
            placeholder="Tell us how we can help you..."
          />
        </div>
      </div>

      {status === 'success' && (
        <div className="form-alert success" style={{ marginTop: '1rem' }}>
          <span>✓</span> {msg}
        </div>
      )}
      {status === 'error' && (
        <div className="form-alert error" style={{ marginTop: '1rem' }}>
          <span>✕</span> {msg}
        </div>
      )}

      <button
        type="submit" disabled={status === 'loading'}
        className="btn btn-gold" style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}
      >
        {status === 'loading' ? <><span className="spinner" /> Sending…</> : 'Send Message →'}
      </button>
    </form>
  );
}
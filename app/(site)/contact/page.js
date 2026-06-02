import ContactForm from '@/components/ContactForm';
export const metadata = { title: 'Contact — LuxeStay' };

const info = [
  { icon:'📍', label:'Address',  value:'123 Luxury Lane\nColombo 03, Sri Lanka' },
  { icon:'📞', label:'Phone',    value:'+94 11 234 5678' },
  { icon:'✉️', label:'Email',    value:'info@luxestay.com' },
  { icon:'🕐', label:'Hours',    value:'Front Desk: 24/7\nReservations: 8am – 8pm' },
];

export default function ContactPage() {
  return (
    <>
      <div className="page-header">
        <p className="page-header-eyebrow">Reach Us</p>
        <h1 className="page-header-title">Get in Touch</h1>
        <p className="page-header-desc">We are love to hear from you. We will respond within 24 hours.</p>
      </div>

      <section className="section">
        <div className="section-inner">
          <div className="contact-layout">
            <ContactForm />
            <div className="contact-info-card">
              <p style={{ fontFamily:'var(--font-display)', fontSize:'1.1rem', color:'var(--white)', marginBottom:'0.25rem' }}>
                Contact Information
              </p>
              <p style={{ fontSize:'0.8rem', color:'#4A403A', marginBottom:'0.5rem' }}>
                Reach us through any of these channels.
              </p>
              {info.map(c => (
                <div key={c.label} className="contact-info-item">
                  <div className="contact-info-icon">{c.icon}</div>
                  <div>
                    <p className="contact-info-label">{c.label}</p>
                    <p className="contact-info-value" style={{ whiteSpace:'pre-line' }}>{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
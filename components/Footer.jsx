import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <p className="footer-brand-name">Luxe<span>Stay</span></p>
          <div className="footer-divider" />
          <p className="footer-desc">
            Experience unmatched luxury in the heart of Colombo. Your perfect escape awaits, curated with care.
          </p>
        </div>

        <div>
          <p className="footer-heading">Navigation</p>
          <ul className="footer-links">
            {[['/', 'Home'], ['/about', 'About Us'], ['/rooms', 'Rooms & Suites'],
              ['/facilities', 'Facilities'], ['/contact', 'Contact']].map(([href, label]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-heading">Contact Us</p>
          {[
            { icon: '📍', text: '123 Luxury Lane, Colombo 03, Sri Lanka' },
            { icon: '📞', text: '+94 11 234 5678' },
            { icon: '✉️', text: 'info@luxestay.com' },
            { icon: '🕐', text: 'Front Desk Open 24/7' },
          ].map(c => (
            <div key={c.text} className="footer-contact-item">
              <span className="footer-contact-icon">{c.icon}</span>
              <span>{c.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} LuxeStay Hotel. All rights reserved.</span>
        <span>Crafted with care in Colombo.</span>
      </div>
    </footer>
  );
}
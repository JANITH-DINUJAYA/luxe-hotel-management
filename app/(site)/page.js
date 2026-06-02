import Link from 'next/link';

const features = [
  {
    icon: '🌅',
    title: 'Skyline Infinity Pool',
    desc: 'Float above the city in a heated rooftop infinity pool with uninterrupted sunset views over Colombo.'
  },
  {
    icon: '🍷',
    title: 'Signature Dining Experience',
    desc: 'Curated tasting menus blending international technique with authentic Sri Lankan flavors, crafted by award-winning chefs.'
  },
  {
    icon: '🌿',
    title: 'Private Wellness Sanctuary',
    desc: 'A tranquil spa escape with steam rooms, aromatherapy rituals, and personalized therapies designed for total renewal.'
  }
];
export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <p className="hero-eyebrow">Welcome to LuxeStay</p>
          <h1 className="hero-title">
  <span className="word w1">Where</span>{" "}
  <span className="word w2">Comfort</span>
  <br />
  <span className="word w3">Meets</span>{" "}
  <span className="word w4 highlight">Elegance</span>
</h1>
          <p className="hero-subtitle">
            Experience world-class hospitality in the heart of Colombo. Every detail, perfected for you.
          </p>
          <div className="hero-actions">
            <Link href="/rooms" className="btn btn-gold">Explore Rooms</Link>
            <Link href="/about" className="btn btn-outline">Our Story</Link>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* Features */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="section-inner">
          <div className="section-header">
            <p className="section-eyebrow">Why Choose Us</p>
            <h2 className="section-title">An Experience Like No Other</h2>
            <div className="gold-divider" />
            <p className="section-desc" style={{ marginTop: '1rem' }}>
              Every amenity thoughtfully curated to elevate your stay.
            </p>
          </div>
          <div className="cards-grid">
            {features.map((f, i) => (
              <div key={f.title} className={`feature-card animate-fade-up delay-${i + 1}`}>
                <span className="feature-icon">{f.icon}</span>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <h2 className="cta-title">Ready for Your Luxury Escape?</h2>
        <p className="cta-desc">Contact us today and let our team craft your perfect stay.</p>
        <Link href="/contact" className="btn btn-outline">Get in Touch →</Link>
      </section>
    </>
  );
}
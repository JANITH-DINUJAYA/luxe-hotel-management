import Link from 'next/link';
import Image from 'next/image';
export const metadata = { title: 'About — LuxeStay' };

const stats = [
  { n: '20+', label: 'Years of Excellence' },
  { n: '150', label: 'Luxury Rooms' },
  { n: '5★',  label: 'Guest Rating' },
  { n: '10k+', label: 'Happy Guests' },
];

const values = [
  'Uncompromising attention to detail',
  'Warm, personalised service for every guest',
  'Sustainable and responsible hospitality',
  'Continual innovation in guest experience',
];

export default function AboutPage() {
  return (
    <>
      <div className="page-header">
        <p className="page-header-eyebrow">Our Story</p>
        <h1 className="page-header-title">About LuxeStay</h1>
        <p className="page-header-desc">A story of passion, elegance, and unmatched hospitality since 2004.</p>
      </div>

      {/* Stats */}
      <section className="section" style={{ background: 'var(--cream-dark)' }}>
        <div className="section-inner">
          <div className="stats-strip">
            {stats.map(s => (
              <div key={s.label} className="stat-item">
                <p className="stat-number">{s.n}</p>
                <p className="stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="section-inner">
          <div className="about-split">
            <div>
              <p className="section-eyebrow">Who We Are</p>
              <h2 className="section-title" style={{ textAlign:'left' }}>
                Crafting Memories Since 2004
              </h2>
              <div className="gold-divider left" style={{ marginBottom:'1.5rem' }} />
              <p className="about-body-text">
                LuxeStay was founded with a singular vision — to create a haven where every guest feels genuinely valued. Nestled in the heart of Colombo, our hotel blends timeless architecture with contemporary comforts.
              </p>
              <p className="about-body-text">
                Our dedicated team works tirelessly to ensure each stay exceeds expectations. From curated room experiences to award-winning dining, we set the benchmark for luxury accommodation in Sri Lanka.
              </p>
              <ul className="about-list">
                {values.map(v => <li key={v}>{v}</li>)}
              </ul>
              <Link href="/contact" className="btn btn-gold" style={{ marginTop:'2rem' }}>
                Get in Touch →
              </Link>
            </div>
            <div className="about-img-wrap">
             <Image
  src="/images/hotel.jpg"
  alt="Luxury Hotel"
  width={600}
  height={700}
  className="about-img"
/>
              <div className="about-img-badge">
                <p style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:700, lineHeight:1 }}>20+</p>
                <p style={{ fontSize:'0.7rem', letterSpacing:'0.1em', marginTop:'0.2rem' }}>YEARS OF EXCELLENCE</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
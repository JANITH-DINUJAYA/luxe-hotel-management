export const metadata = { title: 'Facilities — LuxeStay' };

const facilities = [
  { icon:'🏊', name:'Infinity Pool',     desc:'Heated rooftop infinity pool with panoramic views, open 6am–10pm daily.' },
  { icon:'🍽️', name:'Restaurant & Bar',  desc:'Fine dining with international cuisine, a curated wine list, and live evenings.' },
  { icon:'💆', name:'Spa & Wellness',    desc:'Full-service spa, sauna, steam room, and certified wellness therapists.' },
  { icon:'🏋️', name:'Fitness Center',    desc:'State-of-the-art gym equipment and personal training available 24/7.' },
  { icon:'🤝', name:'Conference Rooms',  desc:'Six modern meeting spaces with AV technology and dedicated concierge support.' },
  { icon:'🚗', name:'Valet Parking',     desc:'Complimentary secure underground valet parking for all hotel guests.' },
];

export default function FacilitiesPage() {
  return (
    <>
      <div className="page-header">
        <p className="page-header-eyebrow">Amenities</p>
        <h1 className="page-header-title">Hotel Facilities</h1>
        <p className="page-header-desc">Everything you need for the perfect stay, all under one roof.</p>
      </div>

      <section className="section">
        <div className="section-inner">
          <div className="cards-grid">
            {facilities.map((f, i) => (
              <div key={f.name} className={`feature-card animate-fade-up delay-${(i % 5) + 1}`}>
                <span className="feature-icon">{f.icon}</span>
                <h3 className="feature-title">{f.name}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
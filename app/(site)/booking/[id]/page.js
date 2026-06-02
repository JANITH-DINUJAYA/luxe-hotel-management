'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

export default function Page() {
  const params = useParams();
  const id = params.id; // This is the dynamic MongoDB room _id passed from the card link

  const [room, setRoom] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [form, setForm] = useState({ name: '', email: '' });
  const [toast, setToast] = useState('');
  const [loading, setLoading] = useState(false); // Processing state for database submission

  // 🚀 FETCH DYNAMIC ROOM DETAILS FROM DATABASE VIA EXISTING API
  useEffect(() => {
    const fetchRoomDetails = async () => {
      try {
        const res = await fetch('/api/rooms');
        const data = await res.json();
        
        if (res.ok) {
          // Track down the specific room inside your MongoDB array matching the active URL ID
          const foundRoom = data.rooms?.find((r) => String(r._id) === String(id));
          setRoom(foundRoom || null);
        }
      } catch (err) {
        console.error('Error reaching room engine telemetry:', err);
      } finally {
        setPageLoading(false);
      }
    };

    if (id) fetchRoomDetails();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      setToast('❌ Please fill all fields');
      setTimeout(() => setToast(''), 2500);
      return;
    }

    setLoading(true);

    try {
      // SEND BOOKING RECORD TO YOUR API/BOOKINGS MONGO DATABASE PIPELINE
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          roomId: room._id, // 🚀 Updated to pass MongoDB ID reference 
          roomName: room.name,
          price: room.price,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setToast('✅ Booking confirmed and saved!');
        setForm({ name: '', email: '' }); // Clear text boxes on successful commit
      } else {
        setToast(`❌ Error: ${data.error || 'Something went wrong'}`);
      }
    } catch (error) {
      console.error(error);
      setToast('❌ Network error. Please try again.');
    } finally {
      setLoading(false);
      setTimeout(() => setToast(''), 3000);
    }
  };

  if (pageLoading) {
    return <div className="booking-page" style={{ padding: '4rem', textAlign: 'center' }}>Loading room specifications...</div>;
  }

  if (!room) {
    return (
      <div className="booking-page" style={{ padding: '4rem', textAlign: 'center' }}>
        <h2>Accommodation spec could not be found</h2>
        <p style={{ margin: '1rem 0', color: '#666' }}>The property may have been removed from server records.</p>
        <Link href="/rooms" className="btn btn-gold btn-sm">Go back to Rooms</Link>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <h1>Booking: {room.name}</h1>

      <div className="booking-grid">
        <div className="booking-image" style={{ position: 'relative', width: '100%', height: '350px' }}>
          <Image
            src={room.image || '/images/placeholder.jpg'}
            alt={room.name}
            fill
            style={{ objectFit: 'cover' }}
            priority
            unoptimized={room.image?.includes('ibb.co')} // 🚀 Protects layout rendering from your ImgBB setup
          />
        </div>

        <div className="booking-details">
          <p className="booking-price-tag" style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>
            Rate: <span style={{ color: 'var(--gold, #B4975A)' }}>${room.price}</span> / night
          </p>

          <form className="booking-form" onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              disabled={loading}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              disabled={loading}
              required
            />

            <button type="submit" disabled={loading} className="btn btn-gold">
              {loading ? 'Processing Reservation...' : 'Confirm Booking'}
            </button>
            
            {toast && <div className="booking-toast" style={{ marginTop: '1rem', fontWeight: '500' }}>{toast}</div>}
          </form>

          <Link href="/rooms" style={{ display: 'inline-block', marginTop: '1.5rem', color: '#666', textDecoration: 'none' }}>
            ← Back to Gallery
          </Link>
        </div>
      </div>
    </div>
  );
}
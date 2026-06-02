'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await fetch('/api/rooms');
        const data = await res.json();
        if (res.ok) setRooms(data.rooms || []);
      } catch (err) {
        console.error('Error fetching rooms:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  if (loading) return <div className="loading">Loading accommodations...</div>;

  return (
    <>
      <div className="page-header">
        <p className="page-header-eyebrow">Accommodations</p>
        <h1 className="page-header-title">Rooms & Suites</h1>
        <p className="page-header-desc">
          Choose from our curated selection of luxury accommodations.
        </p>
      </div>

      <section className="section">
        <div className="section-inner">
          <div className="rooms-grid">
            {rooms.length === 0 ? (
              <p>No rooms available at the moment.</p>
            ) : (
              rooms.map((room) => (
                <div key={room._id} className="room-card">
                  <div className="room-img">
                    <Image
                      src={room.image || '/images/placeholder.jpg'}
                      alt={room.name}
                      width={500}
                      height={350}
                      className="room-image"
                    />
                  </div>

                  <div className="room-body">
                    <p className="room-category">{room.cat}</p>
                    <h3 className="room-name">{room.name}</h3>

                    <div className="room-meta">
                      <span>🛏 {room.beds}</span>
                      <span>📐 {room.size}</span>
                    </div>

                    <div className="room-tags">
                      {room.features?.map((f) => (
                        <span key={f} className="room-tag">{f}</span>
                      ))}
                    </div>

                    <div className="room-footer">
                      <div>
                        <p className="room-price">
                          ${room.price}<span> /night</span>
                        </p>
                      </div>
                      {/* Note: Update dynamic booking paths to point to database _id */}
                      <Link href={`/booking/${room._id}`} className="btn btn-gold btn-sm">
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
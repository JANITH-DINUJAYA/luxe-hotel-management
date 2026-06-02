'use client';
import { useState, useEffect, useCallback } from 'react';
import Sidebar from '@/components/admin/Sidebar';
import BookingTable from './BookingTable'; // Adjust this path if BookingTable is in a different folder

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Use useCallback just like MessagesPage to maintain standard code pattern
  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/bookings');
      const data = await res.json();
      setBookings(data.bookings || []);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleDelete = async (id) => {
    try {
      const res = await fetch('/api/bookings', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });

      if (res.ok) {
        setBookings((prev) => prev.filter((b) => b._id !== id));
      } else {
        alert('Could not delete booking.');
      }
    } catch (error) {
      console.error('Error deleting booking:', error);
      alert('Network failure processing deletion.');
    }
  };

  return (
    // 🚀 MATCHES YOUR EXACT WORKING SIDEBAR GRID PATTERN
    <div className="admin-shell">
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Topbar Layout */}
        <div className="admin-topbar">
          <span className="admin-topbar-title">
            Luxe<span style={{ color: 'var(--gold)' }}>Stay</span>
          </span>
          <button className="admin-hamburger" onClick={() => setSidebarOpen((o) => !o)}>
            ☰
          </button>
        </div>

        {/* Dynamic Inner Main Content Box */}
        <div className="admin-content">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
            <div>
              <p className="admin-page-title">Room Bookings</p>
              <p className="admin-page-sub">
                {bookings.length} reservation{bookings.length !== 1 ? 's' : ''} logged
              </p>
            </div>
            <button onClick={fetchBookings} className="btn btn-ghost btn-sm">
              ↻ Refresh
            </button>
          </div>

          {loading ? (
            <p style={{ color: '#4A403A', fontSize: '0.875rem' }}>Loading reservations…</p>
          ) : (
            <BookingTable bookings={bookings} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </div>
  );
}
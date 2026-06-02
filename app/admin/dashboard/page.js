'use client';
import { useState, useEffect, useCallback } from 'react';
import Sidebar from '@/components/admin/Sidebar';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ messagesCount: 0, bookingsCount: 0, totalRevenue: 0 });
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Unified fetcher to bring down both sets of database documents
  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [messagesRes, bookingsRes] = await Promise.all([
        fetch('/api/admin/messages'),
        fetch('/api/bookings')
      ]);

      const messagesData = await messagesRes.json();
      const bookingsData = await bookingsRes.json();

      const messagesList = messagesData.contacts || [];
      const bookingsList = bookingsData.bookings || [];

      // Calculate total cumulative metrics from bookings data matrix
      const revenue = bookingsList.reduce((acc, curr) => acc + (curr.price || 0), 0);

      setStats({
        messagesCount: messagesList.length,
        bookingsCount: bookingsList.length,
        totalRevenue: revenue
      });
    } catch (err) {
      console.error('Error compiling dashboard metrics:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return (
    <div className="admin-shell">
      {/* Universal Shared Sidebar element */}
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

        {/* Core Content Body */}
        <div className="admin-content">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
            <div>
              <p className="admin-page-title">Management Dashboard</p>
              <p className="admin-page-sub">Real-time overview of your property metrics</p>
            </div>
            <button onClick={fetchDashboardData} className="btn btn-ghost btn-sm">
              ↻ Refresh Overview
            </button>
          </div>

          {loading ? (
            <p style={{ color: '#4A403A', fontSize: '0.875rem' }}>Compiling system telemetry stats...</p>
          ) : (
            /* 🚀 STATS GRID DISPLAY BOX SECTION */
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
              
              {/* Card 1: Bookings Tracker */}
              <div style={{ background: '#B4975A', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '1.5rem' }}>🔑</span>
                  <h3 style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Room Bookings</h3>
                  <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#111827', margin: '0.25rem 0' }}>{stats.bookingsCount}</p>
                </div>
                <Link href="/admin/bookings" style={{ fontSize: '0.875rem', color: 'var(--gold, #B4975A)', textDecoration: 'none', fontWeight: '500', marginTop: '1rem', display: 'inline-block' }}>
                  Manage Bookings →
                </Link>
              </div>

              {/* Card 2: Revenue Matrix Tracker */}
              <div style={{ background: '#B4975A', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.04)' }}>
                <span style={{ fontSize: '1.5rem' }}>💰</span>
                <h3 style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Revenue</h3>
                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10B981', margin: '0.25rem 0' }}>${stats.totalRevenue.toLocaleString()}</p>
                <p style={{ fontSize: '0.75rem', color: '#9CA3AF', margin: 0 }}>Generated from room checkout confirmations</p>
              </div>

              {/* Card 3: Messages Tracker */}
              <div style={{ background: '#B4975A', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '1.5rem' }}>✉️</span>
                  <h3 style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Contact Messages</h3>
                  <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#111827', margin: '0.25rem 0' }}>{stats.messagesCount}</p>
                </div>
                <Link href="/admin/messages" style={{ fontSize: '0.875rem', color: 'var(--gold, #988150)', textDecoration: 'none', fontWeight: '500', marginTop: '1rem', display: 'inline-block' }}>
                  View Inbound Mail →
                </Link>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
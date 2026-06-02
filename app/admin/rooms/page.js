'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/admin/Sidebar';
import Image from 'next/image';

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const [form, setForm] = useState({
    cat: '', name: '', price: '', beds: '', size: '', image: '', features: ''
  });

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/rooms');
      const data = await res.json();
      setRooms(data.rooms || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        alert('Room added successfully!');
        setForm({ cat: '', name: '', price: '', beds: '', size: '', image: '', features: '' });
        fetchRooms();
      } else {
        alert('Failed to save room.');
      }
    } catch (error) {
      console.error(error);
    }
  };

  // 🚀 NEW: DELETE FUNCTIONALITY
  const handleDelete = async (id) => {
    if (!confirm('Are you absolutely sure you want to permanently delete this room from inventory?')) return;
    
    try {
      const res = await fetch('/api/rooms', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });

      if (res.ok) {
        setRooms(prev => prev.filter(room => room._id !== id));
      } else {
        alert('Could not delete room.');
      }
    } catch (error) {
      console.error(error);
      alert('Network failure processing deletion.');
    }
  };

  return (
    <div className="admin-shell">
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Topbar */}
        <div className="admin-topbar">
          <span className="admin-topbar-title">Luxe<span style={{color:'var(--gold)'}}>Stay</span></span>
          <button className="admin-hamburger" onClick={() => setSidebarOpen(o => !o)}>☰</button>
        </div>

        {/* Core Layout Wrap */}
        <div className="admin-content" style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
          
          <div style={{ marginBottom: '2rem' }}>
            <p className="admin-page-title" style={{ fontSize: '1.75rem', fontWeight: 'bold', margin: '0' }}>Room Inventory Management</p>
            <p className="admin-page-sub" style={{ color: '#666', margin: '0.25rem 0 0 0' }}>Add new structural listing spaces or clear out existing properties</p>
          </div>
          
          {/* 1. NEW BEAUTIFIED ENTRY FORM CARD */}
          <div style={{ background: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', marginBottom: '3rem' }}>
            <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.2rem', color: '#111', borderBottom: '1px solid #f0f0f0', paddingBottom: '0.75rem' }}>Create New Accommodation Entry</h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Room Name</label>
                <input name="name" placeholder="e.g. Ocean Presidential Suite" value={form.name} onChange={handleChange} required style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }} />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Category Group</label>
                <input name="cat" placeholder="e.g. Suite" value={form.cat} onChange={handleChange} required style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Price Per Night ($)</label>
                <input name="price" type="number" placeholder="e.g. 350" value={form.price} onChange={handleChange} required style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Bed Layout</label>
                <input name="beds" placeholder="e.g. 1 King Bed, 2 Doubles" value={form.beds} onChange={handleChange} required style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Room Size Dimensions</label>
                <input name="size" placeholder="e.g. 75m²" value={form.size} onChange={handleChange} required style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Image URL Host Path</label>
                <input name="image" placeholder="https://i.ibb.co/..." value={form.image} onChange={handleChange} required style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', gridColumn: '1 / -1' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Property Key Features</label>
                <input name="features" placeholder="Separate entries using commas: Sea View, Free Wi-Fi, Jacuzzi, Balcony" value={form.features} onChange={handleChange} style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #ddd' }} />
              </div>

              <button type="submit" style={{ gridColumn: '1 / -1', padding: '0.85rem', background: '#B4975A', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', transition: 'background 0.2s' }}>
                Add Room to Live Inventory
              </button>
            </form>
          </div>

          {/* 2. LIVE INVENTORY VIEW GRID WITH PICTURE PREVIEWS */}
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: '#222' }}>Active Live Listings ({rooms.length})</h3>
          
          {loading ? (
            <p>Syncing properties inventory list...</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {rooms.map(room => (
                <div key={room._id} style={{ background: '#fff', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', border: '1px solid #eaeaea' }}>
                  
                  {/* Image Display */}
                  <div style={{ position: 'relative', width: '100%', height: '180px', background: '#f5f5f5' }}>
                    <Image 
                      src={room.image || '/images/placeholder.jpg'} 
                      alt={room.name}
                      fill
                      style={{ objectFit: 'cover' }}
                      unoptimized={room.image?.includes('ibb.co')} // Guarantees smooth display pipelines for remote strings
                    />
                    <span style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '0.25rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                      {room.cat}
                    </span>
                  </div>

                  {/* Body Details */}
                  <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem', color: '#111' }}>{room.name}</h4>
                      <p style={{ margin: '0 0 0.75rem 0', color: '#666', fontSize: '0.85rem' }}>🛏️ {room.beds} • 📐 {room.size}</p>
                      
                      {/* Price Element */}
                      <p style={{ margin: '0 0 1.25rem 0', fontSize: '1.2rem', fontWeight: 'bold', color: '#B4975A' }}>
                        ${room.price} <span style={{ fontSize: '0.8rem', color: '#888', fontWeight: 'normal' }}>/ night</span>
                      </p>
                    </div>

                    {/* ACTIONS - DELETE ACTION WRAPPED CONTAINER */}
                    <div style={{ borderTop: '1px solid #f5f5f5', paddingTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                      <button 
                        onClick={() => handleDelete(room._id)} 
                        style={{ background: '#FEE2E2', color: '#DC2626', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer', transition: '0.2s' }}
                        onMouseEnter={(e) => e.target.style.background = '#FCA5A5'}
                        onMouseLeave={(e) => e.target.style.background = '#FEE2E2'}
                      >
                        🗑️ Remove Room
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
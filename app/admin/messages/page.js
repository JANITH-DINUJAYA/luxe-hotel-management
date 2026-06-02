'use client';
import { useState, useEffect, useCallback } from 'react';
import Sidebar from '@/components/admin/Sidebar';
import MessageTable from '@/components/admin/MessageTable';

export default function MessagesPage() {
  const [messages, setMessages]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    const res  = await fetch('/api/admin/messages');
    const data = await res.json();
    setMessages(data.contacts || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchMessages(); }, [fetchMessages]);

  const handleDelete = async id => {
    await fetch('/api/admin/messages', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    setMessages(prev => prev.filter(m => m._id !== id));
  };

  return (
    <div className="admin-shell">
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="admin-topbar">
          <span className="admin-topbar-title">Luxe<span style={{color:'var(--gold)'}}>Stay</span></span>
          <button className="admin-hamburger" onClick={() => setSidebarOpen(o => !o)}>☰</button>
        </div>
        <div className="admin-content">
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem', marginBottom:'2rem' }}>
            <div>
              <p className="admin-page-title">Contact Messages</p>
              <p className="admin-page-sub">{messages.length} message{messages.length !== 1 ? 's' : ''} received</p>
            </div>
            <button onClick={fetchMessages} className="btn btn-ghost btn-sm">↻ Refresh</button>
          </div>
          {loading
            ? <p style={{ color: '#4A403A', fontSize: '0.875rem' }}>Loading messages…</p>
            : <MessageTable messages={messages} onDelete={handleDelete} />
          }
        </div>
      </div>
    </div>
  );
}
'use client';
import { useState } from 'react';

export default function BookingTable({ bookings, onDelete }) {
  const [selected, setSelected] = useState(null);

  const confirmDelete = async id => {
    if (!confirm('Cancel/Delete this booking? This action is permanent.')) return;
    await onDelete(id);
  };

  return (
    <>
      <div className="admin-table-wrap">
        <div className="admin-table-header">
          <div>
            <p className="admin-table-title">All Bookings</p>
            <p className="admin-table-count">
              {bookings.length} booking{bookings.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                {['Guest Name', 'Email', 'Room Type', 'Price/Night', 'Date Booked', 'Actions'].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="admin-empty">
                      <span className="admin-empty-icon">🔑</span>
                      <p>No bookings made yet</p>
                    </div>
                  </td>
                </tr>
              ) : bookings.map(b => (
                <tr key={b._id}>
                  <td className="admin-table-name">{b.name}</td>
                  <td className="admin-table-email">{b.email}</td>
                  <td><span className="admin-badge">{b.roomName}</span></td>
                  <td>${b.price}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    {new Date(b.createdAt).toLocaleDateString('en-GB', {
                      day: '2-digit', month: 'short', year: 'numeric'
                    })}
                  </td>
                  <td>
                    <div className="admin-table-actions">
                      <button className="admin-btn-view" onClick={() => setSelected(b)}>View</button>
                      <button className="admin-btn-delete" onClick={() => confirmDelete(b._id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL WINDOW */}
      {selected && (
        <div className="admin-modal-overlay" onClick={() => setSelected(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">Booking Details</h3>
              <button className="admin-modal-close" onClick={() => setSelected(null)}>✕</button>
            </div>
            
            {[
              ['Booking ID', selected._id],
              ['Guest Name', selected.name],
              ['Guest Email', selected.email],
              ['Selected Room', selected.roomName],
              ['Room ID Reference', selected.roomId],
              ['Price Charged', `$${selected.price}`],
              ['Booking Date', new Date(selected.createdAt).toLocaleString()]
            ].map(([k, v]) => (
              <div key={k} className="admin-modal-row">
                <span className="admin-modal-key">{k}</span>
                <span className="admin-modal-val">{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
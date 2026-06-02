'use client';
import { useState } from 'react';

export default function MessageTable({ messages, onDelete }) {
  const [selected, setSelected] = useState(null);

  const confirmDelete = async id => {
    if (!confirm('Delete this message? This cannot be undone.')) return;
    await onDelete(id);
  };

  return (
    <>
      <div className="admin-table-wrap">
        <div className="admin-table-header">
          <div>
            <p className="admin-table-title">All Messages</p>
            <p className="admin-table-count">{messages.length} record{messages.length !== 1 ? 's' : ''}</p>
          </div>
        </div>

        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                {['Name', 'Email', 'Phone', 'Subject', 'Date', 'Actions'].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {messages.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="admin-empty">
                      <span className="admin-empty-icon">✉</span>
                      <p>No messages yet</p>
                    </div>
                  </td>
                </tr>
              ) : messages.map(m => (
                <tr key={m._id}>
                  <td className="admin-table-name">{m.fullName}</td>
                  <td className="admin-table-email">{m.email}</td>
                  <td>{m.phoneNumber}</td>
                  <td><span className="admin-badge">{m.subject}</span></td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    {new Date(m.createdAt).toLocaleDateString('en-GB', {
                      day: '2-digit', month: 'short', year: 'numeric'
                    })}
                  </td>
                  <td>
                    <div className="admin-table-actions">
                      <button className="admin-btn-view" onClick={() => setSelected(m)}>View</button>
                      <button className="admin-btn-delete" onClick={() => confirmDelete(m._id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="admin-modal-overlay" onClick={() => setSelected(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">Message Details</h3>
              <button className="admin-modal-close" onClick={() => setSelected(null)}>✕</button>
            </div>
            {[['Name', selected.fullName], ['Email', selected.email],
              ['Phone', selected.phoneNumber], ['Subject', selected.subject]].map(([k, v]) => (
              <div key={k} className="admin-modal-row">
                <span className="admin-modal-key">{k}</span>
                <span className="admin-modal-val">{v}</span>
              </div>
            ))}
            <div className="admin-modal-row">
              <span className="admin-modal-key">Message</span>
              <div className="admin-modal-message">{selected.message}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

// 🚀 ADDED BOOKINGS TO THE NAV ITEMS
const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: '▦' },
  { href: '/admin/rooms',     label: 'Manage Rooms', icon: '🏨' },
  { href: '/admin/bookings',  label: 'Bookings',  icon: '🔑' }, // New line
  { href: '/admin/messages',  label: 'Messages',  icon: '✉' },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const pathname = usePathname();
  const router   = useRouter();

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <>
      {mobileOpen && (
        <div className="admin-sidebar-overlay" onClick={onClose} />
      )}
      <aside className={`admin-sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-brand">
          <p className="admin-sidebar-brand-name">Luxe<span>Stay</span></p>
          <p className="admin-sidebar-sub">Admin Panel</p>
        </div>

        <nav className="admin-nav">
          {navItems.map(item => (
            <Link key={item.href} href={item.href}
              className={`admin-nav-item ${pathname === item.href ? 'active' : ''}`}
              onClick={onClose}>
              <span className="admin-nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <button onClick={logout} className="admin-nav-item" style={{ color: '#F87171' }}>
            <span className="admin-nav-icon">⏻</span>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
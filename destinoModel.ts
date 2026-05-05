'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MobileBottomNav } from 'C:/projeto-simples/src/components/organisms/MobileBottomNav';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
    } else {
      setUser(JSON.parse(userData));
    }

    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
    { name: 'Destinos', path: '/admin/destinos', icon: '🏝️' },
    { name: 'Usuários', path: '/admin/usuarios', icon: '👥' },
    { name: 'Reservas', path: '/admin/reservas', icon: '📅' },
  ];

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '2rem', height: '2rem', border: '2px solid #e5e7eb', borderTopColor: '#1f2937', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6' }}>
      {/* Sidebar Desktop */}
      <aside className="sidebar-desktop" style={{ position: 'fixed', left: 0, top: 0, height: '100%', width: '16rem', background: 'white', borderRight: '1px solid #e5e7eb' }}>
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid #e5e7eb' }}>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Immersia</h1>
          <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>Painel Administrativo</p>
        </div>

        <nav style={{ padding: '0.75rem' }}>
          {menuItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.5rem 1rem',
                borderRadius: '0.375rem',
                marginBottom: '0.25rem',
                background: pathname === item.path ? '#f3f4f6' : 'transparent',
                color: pathname === item.path ? '#111827' : '#4b5563',
                textDecoration: 'none',
              }}
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', borderTop: '1px solid #e5e7eb', background: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ width: '2rem', height: '2rem', borderRadius: '9999px', background: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {user.name?.charAt(0) || 'A'}
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', fontWeight: '500' }}>{user.name}</p>
              <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>Administrador</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{ width: '100%', padding: '0.375rem 0.75rem', background: '#f3f4f6', border: 'none', borderRadius: '0.375rem', cursor: 'pointer' }}
          >
            Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content" style={{ marginLeft: isMobile ? 0 : '16rem', padding: '1.5rem' }}>
        {children}
      </main>

      {/* Menu Mobile */}
      <MobileBottomNav menuItems={menuItems} />
    </div>
  );
}
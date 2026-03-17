import { useState, useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, User, Menu, X } from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/orders', label: 'Customer Orders', icon: ShoppingCart },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handler = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  // Close drawer on route change via resize to desktop
  useEffect(() => {
    if (windowWidth >= 768) setMobileOpen(false);
  }, [windowWidth]);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const isDesktop = windowWidth >= 1024;

  // Sidebar content
  const sidebarContent = (collapsed = false) => (
    <>
      {/* Logo */}
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-slate-100">
        <div className="w-8 h-8 rounded-lg bg-brand-400 flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-sm">H</span>
        </div>
        {!collapsed && (
          <span className="font-heading font-bold text-lg text-slate-800">Halleyx</span>
        )}
      </div>

      {/* Navigation */}
      <nav className={`flex-1 py-4 ${collapsed ? 'px-2' : 'px-3'} space-y-1`}>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => isMobile && setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center ${collapsed ? 'justify-center' : ''} gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative group ${
                isActive
                  ? 'bg-brand-50 text-brand-400 shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`
            }
          >
            <Icon size={18} />
            {collapsed ? (
              <span className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                {label}
              </span>
            ) : (
              label
            )}
          </NavLink>
        ))}
      </nav>

      {/* User info */}
      <div className="p-4 border-t border-slate-100">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
            <User size={16} className="text-brand-400" />
          </div>
          {!collapsed && (
            <div>
              <p className="text-sm font-medium text-slate-700">Admin User</p>
              <p className="text-xs text-slate-400">admin@halleyx.com</p>
            </div>
          )}
        </div>
      </div>
    </>
  );

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ── Desktop sidebar (>= 1024px) ── */}
      {isDesktop && (
        <aside className="w-60 bg-white border-r border-slate-200 flex flex-col flex-shrink-0">
          {sidebarContent(false)}
        </aside>
      )}

      {/* ── Tablet sidebar (768-1023px) — icon only ── */}
      {isTablet && (
        <aside className="w-16 bg-white border-r border-slate-200 flex flex-col flex-shrink-0">
          {sidebarContent(true)}
        </aside>
      )}

      {/* ── Mobile overlay + drawer (< 768px) ── */}
      {isMobile && (
        <>
          {/* Dark overlay */}
          {mobileOpen && (
            <div
              className="fixed inset-0 bg-black/40 z-[35]"
              onClick={() => setMobileOpen(false)}
            />
          )}
          {/* Drawer */}
          <aside
            className="fixed top-0 left-0 bottom-0 w-60 bg-white flex flex-col z-[45] shadow-xl"
            style={{
              transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
              transition: 'transform 0.25s ease',
            }}
          >
            {sidebarContent(false)}
          </aside>
        </>
      )}

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile top bar */}
        {isMobile && (
          <div
            className="flex items-center justify-between px-4 flex-shrink-0"
            style={{
              height: 52,
              background: 'white',
              borderBottom: '1px solid #e2e8f0',
              position: 'sticky',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 40,
            }}
          >
            <button
              onClick={() => setMobileOpen(true)}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
            >
              <Menu size={22} />
            </button>
            <span className="font-heading font-bold text-lg text-slate-800">Halleyx</span>
            <div style={{ width: 34 }} />
          </div>
        )}

        <main className="flex-1 overflow-auto bg-[#f8fafb]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

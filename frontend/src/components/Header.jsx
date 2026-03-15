import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ userRole, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home', route: '/', icon: 'Home' },
    { label: 'Market', route: '/market', icon: 'ShoppingBag' },
    { label: 'Farmers', route: '/farmers', icon: 'Users' },
    { label: 'About', route: '/about', icon: 'Info' },
    { label: 'Contact', route: '/contact', icon: 'Mail' }
  ];

  const userLinks = userRole === 'farmer'
    ? [{ label: 'Dashboard', route: '/farmer-dashboard', icon: 'LayoutDashboard' }]
    : userRole === 'customer'
    ? [{ label: 'Profile', route: '/customer-profile', icon: 'User' }]
    : [];

  const allLinks = [...navLinks, ...userLinks];

  const handleLogout = () => {
    onLogout?.();
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="sticky top-0 z-50 bg-white shadow-[8px_8px_0_0_#52734d,16px_16px_0_0_#a3b18a,24px_24px_0_0_#c97d60,32px_32px_0_0_#efd6ac]"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="text-3xl font-black text-[#52734D] font-['Nunito'] tracking-tighter"
            onClick={() => setMobileOpen(false)}
          >
            HarvestLink
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {allLinks.map(({ label, route, icon }) => (
              <NavLink
                key={route}
                to={route}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ` +
                  `hover:bg-[#A3B18A] hover:text-white active:scale-95 ` +
                  (isActive ? 'bg-[#52734D] text-white' : 'text-[#6C584C]')
                }
              >
                <Icon name={icon} className="w-4 h-4" />
                <span className="font-semibold">{label}</span>
              </NavLink>
            ))}

            {userRole ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C97D60] text-white font-semibold transition-all duration-300 hover:bg-[#b3684d] active:scale-95"
              >
                <Icon name="LogOut" className="w-4 h-4" />
                Logout
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <NavLink
                  to="/customer-login"
                  className="px-4 py-2 rounded-xl border-2 border-[#52734D] text-[#52734D] font-semibold transition-all duration-300 hover:bg-[#52734D] hover:text-white active:scale-95"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/farmer-login"
                  className="px-4 py-2 rounded-xl bg-[#52734D] text-white font-semibold transition-all duration-300 hover:bg-[#425a3d] active:scale-95"
                >
                  Farmer Portal
                </NavLink>
              </div>
            )}
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-3 rounded-xl bg-[#EFD6AC] text-[#6C584C] transition-all duration-300 active:scale-95"
            aria-label="Toggle menu"
          >
            <Icon name={mobileOpen ? 'X' : 'Menu'} className="w-6 h-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="md:hidden overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 space-y-3">
              {allLinks.map(({ label, route, icon }) => (
                <NavLink
                  key={route}
                  to={route}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ` +
                    `hover:bg-[#A3B18A] hover:text-white active:scale-95 ` +
                    (isActive ? 'bg-[#52734D] text-white' : 'text-[#6C584C] bg-[#F9F9F9]')
                  }
                >
                  <Icon name={icon} className="w-5 h-5" />
                  <span className="font-semibold">{label}</span>
                </NavLink>
              ))}

              {userRole ? (
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#C97D60] text-white font-semibold transition-all duration-300 hover:bg-[#b3684d] active:scale-95"
                >
                  <Icon name="LogOut" className="w-5 h-5" />
                  Logout
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <NavLink
                    to="/customer-login"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-xl border-2 border-[#52734D] text-[#52734D] font-semibold text-center transition-all duration-300 hover:bg-[#52734D] hover:text-white active:scale-95"
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/farmer-login"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-xl bg-[#52734D] text-white font-semibold text-center transition-all duration-300 hover:bg-[#425a3d] active:scale-95"
                  >
                    Farmer Portal
                  </NavLink>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
// src/components/Navbar.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  Navbar as RBNavbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "./ui/resizable-navbar";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const navItems = [
    { name: "CHATBOT", link: "/chat" },
    { name: "JALSETU", link: "/" },
  ];

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  return (
    <RBNavbar className="top-0">
      {/* Desktop */}
      <NavBody>
        <Link to="/" className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-white">
          <span className="text-2xl font-bold tracking-tight">xI</span>
          <span className="hidden sm:inline font-medium">JalSetu</span>
        </Link>
        <NavItems items={navItems} />
        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="text-white/70 text-sm">Welcome, {user?.name}</span>
              <Link to="/chat" className="px-5 py-2.5 rounded-md border border-white/20 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-white hover:from-cyan-500/30 hover:to-blue-600/30 transition">TRY JALSETU AI</Link>
              <button 
                onClick={handleLogout}
                className="px-4 py-2 rounded-md border border-red-500/20 bg-red-500/10 text-red-300 hover:bg-red-500/20 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 rounded-md border border-white/10 bg-white/5 text-white/90 hover:bg-white/10 transition">Login</Link>
              <Link to="/signup" className="px-4 py-2 rounded-md border border-white/10 bg-white/5 text-white/90 hover:bg-white/10 transition">Signup</Link>
              <Link to="/chat" className="px-5 py-2.5 rounded-md border border-white/20 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-white hover:from-cyan-500/30 hover:to-blue-600/30 transition">TRY JALSETU AI</Link>
            </>
          )}
        </div>
      </NavBody>

      {/* Mobile */}
      <MobileNav>
        <MobileNavHeader>
          <Link to="/" className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-white">
            <span className="text-2xl font-bold tracking-tight">xI</span>
            <span className="font-medium">JalSetu</span>
          </Link>
          <MobileNavToggle isOpen={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        </MobileNavHeader>
        <MobileNavMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
          {navItems.map((item, idx) => (
            <Link
              key={`mobile-link-${idx}`}
              to={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="relative text-neutral-600 dark:text-neutral-300"
            >
              <span className="block">{item.name}</span>
            </Link>
          ))}
          <div className="flex w-full flex-col gap-4">
            {isAuthenticated ? (
              <>
                <div className="text-white/70 text-sm text-center py-2">Welcome, {user?.name}</div>
                <Link to="/chat" onClick={() => setIsMobileMenuOpen(false)} className="w-full px-4 py-2 rounded-md border border-white/20 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-white hover:from-cyan-500/30 hover:to-blue-600/30 transition text-center">TRY JALSETU AI</Link>
                <button 
                  onClick={handleLogout}
                  className="w-full px-4 py-2 rounded-md border border-red-500/20 bg-red-500/10 text-red-300 hover:bg-red-500/20 transition text-center"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full px-4 py-2 rounded-md border border-white/10 bg-white/5 text-white/90 hover:bg-white/10 transition text-center">Login</Link>
                <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)} className="w-full px-4 py-2 rounded-md border border-white/10 bg-white/5 text-white/90 hover:bg-white/10 transition text-center">Signup</Link>
                <Link to="/chat" onClick={() => setIsMobileMenuOpen(false)} className="w-full px-4 py-2 rounded-md border border-white/20 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-white hover:from-cyan-500/30 hover:to-blue-600/30 transition text-center">TRY JALSETU AI</Link>
              </>
            )}
          </div>
        </MobileNavMenu>
      </MobileNav>
    </RBNavbar>
  );
}

export default Navbar;

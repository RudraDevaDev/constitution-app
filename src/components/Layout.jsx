import { useState, useEffect } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';

export default function Layout() {
  // State for the dark mode theme and mobile menu toggle
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // This replaces the document.body.classList.toggle logic from common.js
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-emblem">☼</span>
          <span>
            <strong>CONSTITUTION</strong>
            <small>INDIA · 1950 — PRESENT</small>
          </span>
        </Link>
        
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          {/* NavLink automatically adds an "active" class to the current page URL */}
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/timeline" onClick={closeMenu}>Timeline</NavLink>
          <NavLink to="/amendments" onClick={closeMenu}>Amendments</NavLink>
          <NavLink to="/process" onClick={closeMenu}>Process</NavLink>
          <NavLink to="/power" onClick={closeMenu}>Power Shift</NavLink>
          <NavLink to="/compare" onClick={closeMenu}>Compare</NavLink>
        </nav>

        <button 
          className="icon-btn" 
          aria-label="Toggle theme" 
          onClick={toggleTheme}
        >
          {isDark ? "☀" : "☾"}
        </button>
        
        <button 
          className="menu-btn" 
          onClick={toggleMenu}
        >
          ☰
        </button>
      </header>

      {/* The <Outlet /> is a placeholder where React Router will inject the current Page (like Home or Amendments) */}
      <main>
        <Outlet />
      </main>

      <footer>
        <div className="footer-brand">CONSTITUTION <span>OF INDIA</span></div>
        <p>Educational visualization · Verify legal claims against official sources before relying on them.</p>
        <p>© 2026 Constitution Evolution Project</p>
      </footer>
    </>
  );
}
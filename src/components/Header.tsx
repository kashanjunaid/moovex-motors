
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const closeMenu = () => setMobileMenu(false);

  return (
    <>
      {/* Top Information Bar */}
      <div
        style={{
          background: '#111827',
          color: 'white',
          padding: '10px 5%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          fontSize: '13px',
          width: '100%',
          boxSizing: 'border-box'
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '25px',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}
        >
          <a
            href="mailto:info@moovexmotors.com"
            style={{
              color: 'white',
              textDecoration: 'none'
            }}
          >
            ✉ info@moovexmotors.com
          </a>

          <a
            href="tel:+16479144312"
            style={{
              color: 'white',
              textDecoration: 'none'
            }}
          >
            ☎ +1 647-914-4312
          </a>
          <a
            href="https://maps.app.goo.gl/JcmfwavJguU5a6uG7"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'white', textDecoration: 'none' }}
          >
            📍 84 Kennedy Rd S, Brampton, Ontario
          </a>
        </div>


        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>

          {/* Facebook */}
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ color: 'white' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z" />
            </svg>
          </a>

          {/* Instagram */}
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: 'white' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>

          {/* YouTube */}
          <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube" style={{ color: 'white' }}>
            <svg width="20" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ color: 'white' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.1 0H13v1.6h.1A4 4 0 0 1 16.7 8c3.9 0 4.6 2.5 4.6 5.7V21h-3.8v-6.5c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V21H9.4V9Z" />
            </svg>
          </a>

        </div>

      </div>

      {/* Main Navigation */}
      <header className="site-header">
        <div className="container header-inner">

          <Link to="/" className="logo" onClick={closeMenu}>
            <span className="logo-mark">M</span>
            <span className="logo-text">
              MOOVEX
              <small>MOTORS</small>
            </span>
          </Link>

          <nav className={`main-nav ${mobileMenu ? 'nav-open' : ''}`}>
            <NavLink to="/" onClick={closeMenu}>Home</NavLink>
            <NavLink to="/inventory" onClick={closeMenu}>Inventory</NavLink>
            <NavLink to="/new-cars" onClick={closeMenu}>New Cars</NavLink>
            <NavLink to="/used-cars" onClick={closeMenu}>Used Cars</NavLink>
            <NavLink to="/about" onClick={closeMenu}>About Us</NavLink>
            <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          </nav>

          <div className="header-actions">
            <Link to="/contact" className="header-contact">
              <Phone size={15} />
              <span>Get In Touch</span>
            </Link>

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle menu"
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>

        </div>
      </header>
    </>
  );
}

export default Header;

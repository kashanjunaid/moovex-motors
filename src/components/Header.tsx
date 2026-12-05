
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

function SocialLinks() {
  return (
    <div className="moovex-social-links">

      <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z" />
        </svg>
      </a>

      <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>

      <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
        <svg width="20" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      </a>

      <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.1 0H13v1.6h.1A4 4 0 0 1 16.7 8c3.9 0 4.6 2.5 4.6 5.7V21h-3.8v-6.5c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V21H9.4V9Z" />
        </svg>
      </a>

    </div>
  );
}

function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const closeMenu = () => setMobileMenu(false);

  return (
    <>
      {/* Top Information Bar - Desktop Original Layout */}
      <div className="moovex-top-bar" style={{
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
      }}>

        <div className="moovex-top-details" style={{
          display: 'flex',
          gap: '25px',
          flexWrap: 'wrap',
          alignItems: 'center'
        }}>

          <a href="mailto:info@moovexmotors.com" style={{ color: 'white', textDecoration: 'none' }}>
            ✉ info@moovexmotors.com
          </a>

          <a href="tel:+16479144312" style={{ color: 'white', textDecoration: 'none' }}>
            <span className="moovex-mobile-call-label">Call Us: </span>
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

        <div className="moovex-desktop-social" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <SocialLinks />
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

            {/* Social Icons - Mobile Menu Only */}
            <div className="moovex-mobile-social">
              <SocialLinks />
            </div>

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

      {/* Mobile-only styling */}
      <style>{`
        .moovex-mobile-call-label {
          display: none;
        }

        .moovex-mobile-social {
          display: none;
        }

        .moovex-social-links {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .moovex-social-links a {
          color: white;
          display: inline-flex;
          align-items: center;
          text-decoration: none;
        }

        @media (max-width: 768px) {
          .moovex-top-bar {
            justify-content: flex-start !important;
            padding: 11px 20px !important;
          }

          .moovex-top-details {
            justify-content: flex-start !important;
            width: 100%;
          }

          .moovex-top-details a:first-child,
          .moovex-top-details a:last-child,
          .moovex-desktop-social {
            display: none !important;
          }

          .moovex-top-details a[href^="tel:"] {
            color: #d6b47c !important;
            font-size: 14px;
            font-weight: 800;
          }

          .moovex-mobile-call-label {
            display: inline;
            font-weight: 800;
          }

          .moovex-mobile-social {
            display: none;
            width: 100%;
            padding: 18px 0 10px;
            border-top: 1px solid #eeece6;
            margin-top: 5px;
          }

          .main-nav.nav-open .moovex-mobile-social {
            display: block;
          }

          .moovex-mobile-social .moovex-social-links {
            justify-content: flex-start;
            gap: 25px;
          }

          .moovex-mobile-social .moovex-social-links a {
            color: #a27b45;
            padding: 5px;
          }

          .moovex-mobile-social svg {
            width: 23px;
            height: 23px;
          }
        }
      `}</style>
    </>
  );
}

export default Header;

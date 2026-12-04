import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/" className="logo footer-logo">
              <span className="logo-mark">M</span>
              <span className="logo-text">
                MOOVEX
                <small>MOTORS</small>
              </span>
            </Link>

            <p>
              Discover a better way to find your next vehicle
              with Moovex Motors.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/inventory">Our Inventory</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-links">
            <h4>Our Collection</h4>
            <Link to="/new-cars">New Vehicles</Link>
            <Link to="/used-cars">Pre-Owned Cars</Link>
            <Link to="/inventory">All Vehicles</Link>
            <Link to="/financing">Financing</Link>
          </div>

          <div className="footer-links">
            <h4>Customer Services</h4>
            <Link to="/book-test-drive">Book Test Drive</Link>
            <Link to="/financing">Finance Application</Link>
            <Link to="/contact">Get In Touch</Link>
          </div>

        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Moovex Motors. All rights reserved.
          </span>
          <span>Designed for a better driving experience.</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

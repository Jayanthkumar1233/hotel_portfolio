/* C:\Users\ADMIN\Desktop\Hotel\src\components\Footer.jsx */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Crown, ArrowUp, MapPin, Phone, Mail, Clock } from 'lucide-react';
import '../styles/Footer.css';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <button className="back-to-top" onClick={handleScrollToTop} aria-label="Back to top">
        <ArrowUp size={20} />
      </button>

      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand Info */}
          <div className="footer-column">
            <div className="footer-logo">
              <Crown size={24} className="gold-text-gradient" />
              <span>THE AURELIA GRAND</span>
            </div>
            <p className="footer-desc">
              Experience the pinnacle of ultra-luxury hospitality where timeless elegance, bespoke service, and sophisticated design unite to write extraordinary stories.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social-icon" aria-label="Instagram"><InstagramIcon /></a>
              <a href="#" className="footer-social-icon" aria-label="Facebook"><FacebookIcon /></a>
              <a href="#" className="footer-social-icon" aria-label="Twitter"><TwitterIcon /></a>
              <a href="#" className="footer-social-icon" aria-label="LinkedIn"><LinkedinIcon /></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-column">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li className="footer-link-item"><Link to="/">Home</Link></li>
              <li className="footer-link-item"><Link to="/about">About Us</Link></li>
              <li className="footer-link-item"><Link to="/rooms">Rooms & Suites</Link></li>
              <li className="footer-link-item"><Link to="/gallery">Gallery</Link></li>
              <li className="footer-link-item"><Link to="/amenities">Amenities</Link></li>
              <li className="footer-link-item"><Link to="/dining">Dining</Link></li>
              <li className="footer-link-item"><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Secondary Links */}
          <div className="footer-column">
            <h3 className="footer-title">Exclusives</h3>
            <ul className="footer-links">
              <li className="footer-link-item"><Link to="/experiences">Experiences</Link></li>
              <li className="footer-link-item"><Link to="/offers">Special Offers</Link></li>
              <li className="footer-link-item"><Link to="/events">Events & Weddings</Link></li>
              <li className="footer-link-item"><Link to="/faq">FAQs</Link></li>
              <li className="footer-link-item"><Link to="/policies">Hotel Policies</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="footer-column">
            <h3 className="footer-title">Contact Info</h3>
            <div className="footer-info">
              <div className="footer-info-item">
                <MapPin size={16} className="footer-info-icon" />
                <span>100 Aurelia Boulevard, Oceanview Crescent, Grand Lagoon</span>
              </div>
              <div className="footer-info-item">
                <Phone size={16} className="footer-info-icon" />
                <span>+1 (800) 555-AURELIA</span>
              </div>
              <div className="footer-info-item">
                <Mail size={16} className="footer-info-icon" />
                <span>concierge@aureliagrand.com</span>
              </div>
              <div className="footer-info-item">
                <Clock size={16} className="footer-info-icon" />
                <span>24 Hours Guest Assistance</span>
              </div>
            </div>

            <h3 className="footer-title" style={{ marginTop: '0.5rem' }}>Newsletter</h3>
            <form onSubmit={handleSubscribe} className="footer-newsletter-form">
              <div className="newsletter-input-group">
                <input 
                  type="email" 
                  className="glass-input" 
                  placeholder="Your Email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary" style={{ padding: '0 15px' }}>
                  Join
                </button>
              </div>
              {submitted && (
                <span className="newsletter-success">Welcome to our exclusive list.</span>
              )}
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} The Aurelia Grand. All Rights Reserved.</span>
          <div className="footer-bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-conditions">Terms & Conditions</Link>
            <Link to="/policies">Cancellation Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

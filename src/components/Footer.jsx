import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="/images/Light-Logo.jpg" alt="Power Consilium System" className="footer-logo-img" />
            </Link>
            <p>Trusted provider of UPS and power infrastructure solutions since 2013. End-to-end services across India.</p>
            <a href="tel:9653101292" className="footer-contact">
              <Phone size={16} />
              9653101292
            </a>
            <a href="mailto:sales@power-consilium.com" className="footer-contact">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              sales@power-consilium.com
            </a>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/#about">About Us</Link></li>
              <li><Link to="/#services">Services</Link></li>
              <li><Link to="/#products">Products</Link></li>
              <li><Link to="/#why-choose-us">Why Choose Us</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <ul>
              <li><Link to="/services/pan-india-ups-amc">UPS AMC Services</Link></li>
              <li><Link to="/services/installation-commissioning">Installation & Commissioning</Link></li>
              <li><Link to="/#services">Site Inspection & Load Study</Link></li>
              <li><Link to="/#services">Battery Supply & Replacements</Link></li>
              <li><Link to="/#services">Supply of UPS on Rent</Link></li>
              <li><Link to="/#services">Energy & Power Audit</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><Link to="/#contact">Get in Touch</Link></li>
              <li><a href="tel:9653101292">9653101292</a></li>
              <li><a href="mailto:sales@power-consilium.com">Email Us</a></li>
            </ul>
          </div>

          <div className="footer-col footer-social-col">
            <h4>We Are Here</h4>
            <div className="footer-social-logos">
              <a href="https://www.indiamart.com/power-consilium-system/" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="IndiaMART">
                <img src="/images/indiamart-logo.webp" alt="IndiaMART" />
              </a>
              <a href="https://www.linkedin.com/company/power-consilium-system/" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="LinkedIn">
                <img src="/images/linkedin-icon.svg" alt="LinkedIn" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2013 – 2026 Power Consilium System. All rights reserved.</span>
          <div className="footer-links">
            <a href="/#about">Terms of Use</a>
            <a href="/#about">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

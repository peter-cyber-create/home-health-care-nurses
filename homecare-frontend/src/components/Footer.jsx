import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Home Health Care Nurses</h3>
            <p className="tagline">Bringing Professional Healthcare to Your Doorstep</p>
            <p className="location">📍 Wandegeya, Kampala, Uganda</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/blog">Insights</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul>
              <li>📞 Phone: <a href="tel:+256200930565">0200930565</a></li>
              <li>💬 WhatsApp: <a href="https://wa.me/256200930565">0200930565</a></li>
              <li>✉️ Email: <a href="mailto:homehealthcarenurses@gmail.com">homehealthcarenurses@gmail.com</a></li>
              <li>🌐 Website: <a href="https://www.homehealthcarenursesuganda.com" target="_blank" rel="noopener noreferrer">www.homehealthcarenursesuganda.com</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Office Hours</h4>
            <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
            <p className="emergency">Emergency services available 24/7</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Home Health Care Nurses. All rights reserved.</p>
          <p className="established">Established 2025</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer


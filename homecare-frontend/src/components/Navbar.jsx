import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-wrapper">
          <Link to="/" className="logo">
            <span className="logo-icon">🏥</span>
            <span className="logo-text">Home Health Care Nurses</span>
          </Link>
          
          <button 
            className="mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
            <li>
              <Link 
                to="/" 
                className={isActive('/') ? 'active' : ''}
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className={isActive('/about') ? 'active' : ''}
                onClick={() => setIsOpen(false)}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link 
                to="/services" 
                className={isActive('/services') ? 'active' : ''}
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
            </li>
            <li>
              <Link 
                to="/testimonials" 
                className={isActive('/testimonials') ? 'active' : ''}
                onClick={() => setIsOpen(false)}
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link 
                to="/blog" 
                className={isActive('/blog') ? 'active' : ''}
                onClick={() => setIsOpen(false)}
              >
                Insights
              </Link>
            </li>
            <li>
              <Link 
                to="/careers" 
                className={isActive('/careers') ? 'active' : ''}
                onClick={() => setIsOpen(false)}
              >
                Careers
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className={isActive('/contact') ? 'active' : ''}
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
            </li>
            <li>
              <Link 
                to="/booking" 
                className="nav-cta"
                onClick={() => setIsOpen(false)}
              >
                Book Care Now
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar


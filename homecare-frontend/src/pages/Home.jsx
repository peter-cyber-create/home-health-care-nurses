import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="container">
            <h1 className="hero-title">Bringing Professional Healthcare to Your Doorstep</h1>
            <p className="hero-subtitle">
              Compassionate, professional, and affordable home-based nursing care 
              that enhances quality of life and supports families in the comfort of their own homes.
            </p>
            <div className="hero-buttons">
              <Link to="/booking" className="btn btn-primary">Book Care Now</Link>
              <Link to="/contact" className="btn btn-secondary">Get Support</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Preview */}
      <section className="section services-preview">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive home care services tailored to meet your unique needs
          </p>
          <div className="services-grid">
            <div className="service-card-preview">
              <div className="service-icon-wrapper">
                <span className="service-icon">💉</span>
              </div>
              <h3>Skilled Nursing Care</h3>
              <p>Professional medical care including wound management, medication administration, and vital signs monitoring.</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card-preview">
              <div className="service-icon-wrapper">
                <span className="service-icon">👴</span>
              </div>
              <h3>Elderly Care</h3>
              <p>Compassionate assistance with daily living activities, companionship, and medication management for seniors.</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card-preview">
              <div className="service-icon-wrapper">
                <span className="service-icon">👶</span>
              </div>
              <h3>Maternal & Newborn Care</h3>
              <p>Postnatal care for new mothers and comprehensive newborn care guidance and support.</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card-preview">
              <div className="service-icon-wrapper">
                <span className="service-icon">🤲</span>
              </div>
              <h3>Palliative Care</h3>
              <p>Comfort-focused care with pain management and emotional support for patients and families.</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card-preview">
              <div className="service-icon-wrapper">
                <span className="service-icon">🏥</span>
              </div>
              <h3>Post-Hospital Recovery</h3>
              <p>Specialized care to help patients transition smoothly from hospital to home recovery.</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card-preview">
              <div className="service-icon-wrapper">
                <span className="service-icon">📚</span>
              </div>
              <h3>Health Education</h3>
              <p>Counseling and education on patient care, nutrition, and healthy lifestyle choices.</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-choose">
        <div className="container">
          <h2 className="section-title">Why Choose Home Health Care Nurses?</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Compassion</h3>
              <p>We treat every client with the utmost dignity, respect, and cultural sensitivity, ensuring they feel valued and cared for.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">✓</div>
              <h3>Reliability</h3>
              <p>Our team consists of qualified, registered nurses thoroughly vetted for skill and character, ensuring consistent, professional care.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🏥</div>
              <h3>Professional Care</h3>
              <p>Licensed healthcare professionals with hands-on experience delivering clinical excellence in the comfort of your home.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">👨‍👩‍👧‍👦</div>
              <h3>Family Support</h3>
              <p>We develop individualized care plans in consultation with your doctor and family, ensuring everyone feels supported.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">
            Real stories from families who trust us with their care
          </p>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "The care provided by Home Health Care Nurses has been exceptional. The nurses are compassionate, professional, and truly care about my mother's wellbeing. We couldn't be happier."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">SM</div>
                <div>
                  <div className="testimonial-name">Sarah Mukasa</div>
                  <div className="testimonial-role">Daughter of Client</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "After my surgery, having a professional nurse come to my home made all the difference. The recovery was smooth, and I felt supported every step of the way."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">JK</div>
                <div>
                  <div className="testimonial-name">James Kato</div>
                  <div className="testimonial-role">Client</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "The team's dedication to providing quality care is evident in everything they do. They've become like family to us, and we're grateful for their support."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">AN</div>
                <div>
                  <div className="testimonial-name">Agnes Nakato</div>
                  <div className="testimonial-role">Family Member</div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/testimonials" className="btn btn-secondary">Read More Testimonials</Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Experience Compassionate Home Care?</h2>
          <p>Let us help you or your loved one receive the professional, personalized care you deserve in the comfort of home.</p>
          <div className="cta-buttons">
            <Link to="/booking" className="btn btn-primary">Schedule a Visit</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home

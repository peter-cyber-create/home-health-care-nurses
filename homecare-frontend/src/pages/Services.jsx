import { Link } from 'react-router-dom'
import './Services.css'

const Services = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <h1>Our Core Services</h1>
          <p className="hero-subtitle">
            We offer a wide range of services tailored to meet individual needs
          </p>
        </div>
      </section>

      {/* Skilled Nursing Care */}
      <section className="section">
        <div className="container">
          <div className="service-detail">
            <div className="service-header">
              <div className="service-icon">💉</div>
              <h2>Skilled Nursing Care</h2>
            </div>
            <div className="service-items">
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Wound dressing and management</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Administration of injections and medications</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Monitoring of vital signs (blood pressure, sugar levels, pulse)</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Post-operative care and rehabilitation support</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Catheter and stoma care</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Management of chronic diseases (e.g., Diabetes, Hypertension, HIV/AIDS)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Elderly Care */}
      <section className="section service-alt">
        <div className="container">
          <div className="service-detail">
            <div className="service-header">
              <div className="service-icon">👴</div>
              <h2>Elderly Care (Geriatric Care)</h2>
            </div>
            <div className="service-items">
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Assistance with daily living activities (bathing, dressing, feeding)</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Companionship and mental wellness checks</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Mobility assistance and fall prevention</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Medication reminders and management</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maternal and Newborn Care */}
      <section className="section">
        <div className="container">
          <div className="service-detail">
            <div className="service-header">
              <div className="service-icon">👶</div>
              <h2>Maternal and Newborn Care</h2>
            </div>
            <div className="service-items">
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Postnatal care for new mothers</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Newborn baby care guidance and support</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Assistance with breastfeeding</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Palliative Care */}
      <section className="section service-alt">
        <div className="container">
          <div className="service-detail">
            <div className="service-header">
              <div className="service-icon">🤲</div>
              <h2>Palliative Care</h2>
            </div>
            <div className="service-items">
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Pain and symptom management for patients with life-limiting illnesses</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Emotional and spiritual support for the patient and family</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Enhancing comfort and dignity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Education */}
      <section className="section">
        <div className="container">
          <div className="service-detail">
            <div className="service-header">
              <div className="service-icon">📚</div>
              <h2>Health Education and Counseling</h2>
            </div>
            <div className="service-items">
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Educating families on patient care, nutrition, and disease prevention</span>
              </div>
              <div className="service-item">
                <span className="check-icon">✓</span>
                <span>Counseling on medication adherence and healthy lifestyle choices</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Contact us today to discuss your home care needs</p>
          <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
        </div>
      </section>
    </main>
  )
}

export default Services


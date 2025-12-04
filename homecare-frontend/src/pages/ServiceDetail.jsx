import { useParams, Link } from 'react-router-dom'
import './ServiceDetail.css'

const ServiceDetail = () => {
  const { slug } = useParams()

  // In a real app, you'd fetch this from an API
  const service = {
    title: "Skilled Nursing Care",
    icon: "💉",
    description: "Professional medical care delivered in the comfort of your home by qualified, registered nurses.",
    benefits: [
      "Expert medical care from licensed professionals",
      "Reduced risk of hospital-acquired infections",
      "Personalized care plans tailored to your needs",
      "Comfort and familiarity of home environment",
      "Family involvement in care decisions",
      "Cost-effective alternative to hospital stays"
    ],
    included: [
      "Wound dressing and management",
      "Administration of injections and medications",
      "Monitoring of vital signs (blood pressure, sugar levels, pulse)",
      "Post-operative care and rehabilitation support",
      "Catheter and stoma care",
      "Management of chronic diseases (Diabetes, Hypertension, HIV/AIDS)",
      "Health assessments and reporting",
      "Coordination with doctors and healthcare providers"
    ],
    content: `
      <p>Our skilled nursing care services bring professional medical expertise directly to your home. Our registered nurses are trained to provide comprehensive clinical care while ensuring comfort and dignity for every patient.</p>
      
      <h2>What Makes Our Skilled Nursing Care Special</h2>
      <p>We understand that receiving medical care can be stressful. That's why we've built our service around compassion, professionalism, and personalized attention. Every care plan is developed in consultation with your doctor and family to ensure the best possible outcomes.</p>
      
      <h2>Who Can Benefit</h2>
      <p>Our skilled nursing services are ideal for:</p>
      <ul>
        <li>Patients recovering from surgery or hospitalization</li>
        <li>Individuals with chronic conditions requiring ongoing monitoring</li>
        <li>Patients needing wound care or medication management</li>
        <li>Those requiring post-operative rehabilitation support</li>
        <li>Patients with complex medical needs</li>
      </ul>
      
      <h2>Our Approach</h2>
      <p>We believe in holistic care that addresses not just medical needs, but emotional and social wellbeing. Our nurses take time to understand each patient's unique situation and work closely with families to ensure continuity of care.</p>
    `
  }

  return (
    <main>
      <section className="service-detail-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="container">
            <Link to="/services" className="breadcrumb">← Back to Services</Link>
            <div className="service-header">
              <div className="service-icon-large">{service.icon}</div>
              <h1>{service.title}</h1>
              <p className="service-description">{service.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section service-benefits">
        <div className="container">
          <h2 className="section-title">Benefits</h2>
          <div className="benefits-list">
            {service.benefits.map((benefit, index) => (
              <div key={index} className="benefit-item">
                <span className="benefit-check">✓</span>
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section service-content">
        <div className="container">
          <div className="content-wrapper" dangerouslySetInnerHTML={{ __html: service.content }} />
        </div>
      </section>

      <section className="section service-included">
        <div className="container">
          <h2 className="section-title">What's Included</h2>
          <div className="included-grid">
            {service.included.map((item, index) => (
              <div key={index} className="included-item">
                <span className="included-icon">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-cta">
        <div className="container">
          <h2>Ready to Schedule a Visit?</h2>
          <p>Contact us today to discuss your care needs and schedule a consultation.</p>
          <div className="cta-buttons">
            <Link to="/booking" className="btn btn-primary">Schedule a Visit</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ServiceDetail



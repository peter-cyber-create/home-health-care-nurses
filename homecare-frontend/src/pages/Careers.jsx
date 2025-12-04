import { Link } from 'react-router-dom'
import './Careers.css'

const Careers = () => {
  const openings = [
    {
      title: "Registered Nurse",
      department: "Clinical Services",
      type: "Full-time",
      location: "Kampala, Uganda",
      description: "We are seeking a compassionate and experienced Registered Nurse to join our team. You will provide skilled nursing care to clients in their homes."
    },
    {
      title: "Nursing Assistant",
      department: "Clinical Services",
      type: "Full-time",
      location: "Kampala, Uganda",
      description: "Join our team as a Nursing Assistant to provide essential support to our clients with daily living activities and companionship."
    },
    {
      title: "Care Coordinator",
      department: "Administration",
      type: "Full-time",
      location: "Kampala, Uganda",
      description: "We need a Care Coordinator to manage client care plans, coordinate with families and healthcare providers, and ensure quality service delivery."
    }
  ]

  const benefits = [
    { icon: "💰", title: "Competitive Salary", desc: "Fair compensation for your dedication" },
    { icon: "🏥", title: "Professional Development", desc: "Ongoing training and growth opportunities" },
    { icon: "❤️", title: "Meaningful Work", desc: "Make a real difference in people's lives" },
    { icon: "🤝", title: "Supportive Team", desc: "Work with compassionate professionals" },
    { icon: "📅", title: "Flexible Schedule", desc: "Balance work and personal life" },
    { icon: "🏆", title: "Recognition", desc: "Your contributions are valued and appreciated" }
  ]

  return (
    <main>
      <section className="careers-hero">
        <div className="container">
          <h1>Join Our Caring Family</h1>
          <p className="hero-subtitle">
            Be part of a team that's making a real difference in people's lives
          </p>
        </div>
      </section>

      <section className="section benefits-section">
        <div className="container">
          <h2 className="section-title">Why Work With Us</h2>
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section openings-section">
        <div className="container">
          <h2 className="section-title">Current Openings</h2>
          <div className="openings-list">
            {openings.map((opening, index) => (
              <div key={index} className="opening-card">
                <div className="opening-header">
                  <div>
                    <h3>{opening.title}</h3>
                    <div className="opening-meta">
                      <span className="meta-item">{opening.department}</span>
                      <span className="meta-separator">•</span>
                      <span className="meta-item">{opening.type}</span>
                      <span className="meta-separator">•</span>
                      <span className="meta-item">{opening.location}</span>
                    </div>
                  </div>
                  <Link to="/contact" className="btn btn-primary">Apply Now</Link>
                </div>
                <p className="opening-description">{opening.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section culture-section">
        <div className="container">
          <h2 className="section-title">Our Culture</h2>
          <p className="section-subtitle">
            We believe in creating a supportive, compassionate work environment where every team member can thrive
          </p>
          <div className="culture-content">
            <div className="culture-text">
              <p>
                At Home Health Care Nurses, we understand that our team is our greatest asset. We foster a culture of respect, 
                collaboration, and continuous learning. Our nurses and staff are not just employees—they're valued members of 
                a caring family dedicated to making a positive impact in our community.
              </p>
              <p>
                We provide ongoing professional development opportunities, competitive compensation, and a supportive work 
                environment that recognizes and appreciates your contributions. Join us in our mission to bring professional, 
                compassionate healthcare to families across Uganda.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section-careers">
        <div className="container">
          <h2>Ready to Make a Difference?</h2>
          <p>If you don't see a position that matches your skills, we'd still love to hear from you.</p>
          <Link to="/contact" className="btn btn-secondary">Get in Touch</Link>
        </div>
      </section>
    </main>
  )
}

export default Careers



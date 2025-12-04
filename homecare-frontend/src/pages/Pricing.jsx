import { Link } from 'react-router-dom'
import './Pricing.css'

const Pricing = () => {
  const plans = [
    {
      name: "Basic Care",
      price: "Custom",
      period: "Quote",
      features: [
        "Essential daily living assistance",
        "Medication reminders",
        "Basic health monitoring",
        "Weekly visits",
        "Care plan consultation"
      ],
      popular: false
    },
    {
      name: "Standard Care",
      price: "Custom",
      period: "Quote",
      features: [
        "All Basic Care features",
        "Skilled nursing services",
        "Wound care management",
        "Vital signs monitoring",
        "Bi-weekly visits",
        "24/7 emergency support"
      ],
      popular: true
    },
    {
      name: "Premium Care",
      price: "Custom",
      period: "Quote",
      features: [
        "All Standard Care features",
        "Daily nursing visits",
        "Post-operative care",
        "Chronic disease management",
        "Family health education",
        "Priority emergency response",
        "Dedicated care coordinator"
      ],
      popular: false
    }
  ]

  const addOns = [
    { icon: "💉", name: "Medication Administration", desc: "Professional medication management" },
    { icon: "🩹", name: "Wound Care", desc: "Specialized wound dressing and management" },
    { icon: "📊", name: "Health Monitoring", desc: "Regular vital signs and health assessments" },
    { icon: "🏥", name: "Post-Hospital Care", desc: "Transitional care after hospital discharge" },
    { icon: "👶", name: "Maternal Care", desc: "Postnatal and newborn care services" },
    { icon: "🤲", name: "Palliative Care", desc: "Comfort-focused care and support" }
  ]

  return (
    <main>
      <section className="pricing-hero">
        <div className="container">
          <h1>Transparent, Affordable Pricing</h1>
          <p className="hero-subtitle">
            Quality home care services tailored to your needs and budget
          </p>
        </div>
      </section>

      <section className="section pricing-plans">
        <div className="container">
          <h2 className="section-title">Care Plans</h2>
          <p className="section-subtitle">
            Choose a plan that fits your needs, or customize your own
          </p>
          <div className="plans-grid">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className={`plan-card ${plan.popular ? 'popular' : ''}`}
              >
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  <span className="price-amount">{plan.price}</span>
                  <span className="price-period">/{plan.period}</span>
                </div>
                <ul className="plan-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="feature-icon">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn-primary">Request Quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section addons-section">
        <div className="container">
          <h2 className="section-title">Add-On Services</h2>
          <p className="section-subtitle">
            Enhance your care plan with additional specialized services
          </p>
          <div className="addons-grid">
            {addOns.map((addon, index) => (
              <div key={index} className="addon-card">
                <div className="addon-icon">{addon.icon}</div>
                <h3>{addon.name}</h3>
                <p>{addon.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-cta">
        <div className="container">
          <h2>Need a Custom Quote?</h2>
          <p>Every family's needs are unique. Contact us for a personalized quote based on your specific requirements.</p>
          <Link to="/contact" className="btn btn-secondary">Get Custom Quote</Link>
        </div>
      </section>
    </main>
  )
}

export default Pricing



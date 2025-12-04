import './About.css'

const About = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About Home Health Care Nurses</h1>
          <p className="hero-tagline">Bringing Professional Healthcare to Your Doorstep</p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section">
        <div className="container">
          <div className="content-section">
            <h2 className="section-title">Company Overview</h2>
            <div className="about-grid">
              <div className="about-info">
                <div className="info-item">
                  <strong>Company Name:</strong> Home Health Care Nurses
                </div>
                <div className="info-item">
                  <strong>Physical Location:</strong> Wandegeya, Kampala, Uganda
                </div>
                <div className="info-item">
                  <strong>Service Area:</strong> Uganda
                </div>
                <div className="info-item">
                  <strong>Year Established:</strong> 2025
                </div>
              </div>
              <div className="mission-vision">
                <div className="mission-box">
                  <h3>Our Mission</h3>
                  <p>To provide compassionate, professional, and affordable home-based nursing care that enhances the quality of life for our clients, promotes recovery, and supports families in the comfort and dignity of their own homes.</p>
                </div>
                <div className="vision-box">
                  <h3>Our Vision</h3>
                  <p>To be the leading and most trusted provider of home care nursing services in Uganda, setting the standard for excellence in community-based healthcare.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section who-we-are">
        <div className="container">
          <h2 className="section-title">Who We Are</h2>
          <div className="content-text">
            <p>
              Home Health Care Nurses is a dedicated and fully registered healthcare service provider based in Wandegeya, Kampala. We recognize the growing need for accessible and personalized medical care, especially for the elderly, chronically ill, post-operative patients, and those who find it difficult to visit hospitals regularly.
            </p>
            <p>
              Founded by a team of experienced Ugandan nurses and healthcare professionals, we bridge the gap between hospital and home. We are committed to delivering a standard of care that is not only clinical but also holistic, respecting the cultural values and individual preferences of each client and their family.
            </p>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Team</h2>
          <p className="section-subtitle">
            Our greatest asset is our team. The clinical staff at Home Care Nurses are:
          </p>
          <div className="team-features">
            <div className="team-feature">
              <div className="team-icon">🎓</div>
              <h3>Qualified</h3>
              <p>Hold recognized nursing diplomas or degrees from accredited institutions.</p>
            </div>
            <div className="team-feature">
              <div className="team-icon">📜</div>
              <h3>Registered</h3>
              <p>Licensed to practice by the Uganda Nurses and Midwives Council.</p>
            </div>
            <div className="team-feature">
              <div className="team-icon">💼</div>
              <h3>Experienced</h3>
              <p>Possess hands-on experience in various hospital and clinical settings.</p>
            </div>
            <div className="team-feature">
              <div className="team-icon">📚</div>
              <h3>Continuous Learners</h3>
              <p>Participate in regular training to stay updated on the best practices in patient care.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Commitment */}
      <section className="section community-section">
        <div className="container">
          <h2 className="section-title">Community Commitment</h2>
          <div className="content-text">
            <p>
              Home Health Care Nurses is more than a business; we are a partner in community health. We are committed to:
            </p>
            <ul className="commitment-list">
              <li>Creating employment opportunities for local healthcare professionals.</li>
              <li>Participating in community health awareness campaigns.</li>
              <li>Offering discounted services to vulnerable families where possible.</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About


import { useState } from 'react'
import './Booking.css'

const Booking = () => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    serviceType: '',
    patientName: '',
    patientAge: '',
    relationship: '',
    address: '',
    phone: '',
    email: '',
    preferredDate: '',
    preferredTime: '',
    specialNeeds: '',
    emergencyContact: '',
    emergencyPhone: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // In a real app, submit to backend
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <main>
        <section className="booking-confirmation">
          <div className="container">
            <div className="confirmation-card">
              <div className="checkmark-icon">✓</div>
              <h1>Booking Request Received!</h1>
              <p>Thank you for choosing Home Health Care Nurses. We've received your booking request and will contact you within 24 hours to confirm the details.</p>
              <p className="confirmation-note">A confirmation email has been sent to {formData.email}</p>
              <a href="/" className="btn btn-primary">Return Home</a>
            </div>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main>
      <section className="booking-hero">
        <div className="container">
          <h1>Book Care Now</h1>
          <p className="hero-subtitle">
            Fill out the form below and we'll get back to you within 24 hours
          </p>
        </div>
      </section>

      <section className="section booking-section">
        <div className="container">
          <div className="booking-progress">
            <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
              <div className="step-number">1</div>
              <span>Service Details</span>
            </div>
            <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-number">2</div>
              <span>Patient Information</span>
            </div>
            <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
              <div className="step-number">3</div>
              <span>Schedule & Contact</span>
            </div>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="form-step">
                <h2>Service Details</h2>
                <div className="form-group">
                  <label>Service Type *</label>
                  <select 
                    name="serviceType" 
                    value={formData.serviceType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="skilled-nursing">Skilled Nursing Care</option>
                    <option value="elderly-care">Elderly Care</option>
                    <option value="maternal-care">Maternal & Newborn Care</option>
                    <option value="palliative">Palliative Care</option>
                    <option value="post-hospital">Post-Hospital Recovery</option>
                    <option value="health-education">Health Education</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Special Needs or Requirements</label>
                  <textarea
                    name="specialNeeds"
                    value={formData.specialNeeds}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Please describe any special requirements or needs..."
                  ></textarea>
                </div>
                <button type="button" onClick={handleNext} className="btn btn-primary">
                  Next Step →
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="form-step">
                <h2>Patient Information</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label>Patient Name *</label>
                    <input
                      type="text"
                      name="patientName"
                      value={formData.patientName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Age *</label>
                    <input
                      type="number"
                      name="patientAge"
                      value={formData.patientAge}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Your Relationship to Patient *</label>
                  <select 
                    name="relationship" 
                    value={formData.relationship}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select relationship</option>
                    <option value="self">Self</option>
                    <option value="spouse">Spouse</option>
                    <option value="child">Child</option>
                    <option value="parent">Parent</option>
                    <option value="sibling">Sibling</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Patient Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    placeholder="Full address including area"
                  />
                </div>
                <div className="form-buttons">
                  <button type="button" onClick={handleBack} className="btn btn-secondary">
                    ← Back
                  </button>
                  <button type="button" onClick={handleNext} className="btn btn-primary">
                    Next Step →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-step">
                <h2>Schedule & Contact Information</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label>Preferred Date *</label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Preferred Time *</label>
                    <select 
                      name="preferredTime" 
                      value={formData.preferredTime}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select time</option>
                      <option value="morning">Morning (8 AM - 12 PM)</option>
                      <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                      <option value="evening">Evening (4 PM - 8 PM)</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Emergency Contact Name</label>
                    <input
                      type="text"
                      name="emergencyContact"
                      value={formData.emergencyContact}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Emergency Contact Phone</label>
                    <input
                      type="tel"
                      name="emergencyPhone"
                      value={formData.emergencyPhone}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="form-buttons">
                  <button type="button" onClick={handleBack} className="btn btn-secondary">
                    ← Back
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Submit Booking Request
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  )
}

export default Booking



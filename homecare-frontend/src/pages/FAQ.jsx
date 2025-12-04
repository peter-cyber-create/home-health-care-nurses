import { useState } from 'react'
import './FAQ.css'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "What services do you provide?",
      answer: "We offer a comprehensive range of home care services including skilled nursing care, elderly care, maternal and newborn care, palliative care, post-hospital recovery, and health education. Our services are tailored to meet individual needs."
    },
    {
      question: "Are your nurses qualified and registered?",
      answer: "Yes, all our nurses are qualified professionals holding recognized nursing diplomas or degrees from accredited institutions. They are licensed to practice by the Uganda Nurses and Midwives Council and undergo regular training to stay updated on best practices."
    },
    {
      question: "How do I book a service?",
      answer: "You can book a service by calling us at 0200930565, sending a WhatsApp message, emailing us at homehealthcarenurses@gmail.com, or using our online booking form. We'll discuss your needs and arrange a visit."
    },
    {
      question: "What areas do you serve?",
      answer: "We currently serve Kampala and surrounding areas in Uganda. Our main office is located in Wandegeya, Kampala. Please contact us to confirm if we serve your specific location."
    },
    {
      question: "How much do your services cost?",
      answer: "Our pricing varies depending on the type and frequency of services needed. We provide competitive and transparent pricing. Please contact us for a personalized quote based on your specific requirements."
    },
    {
      question: "Do you provide emergency services?",
      answer: "Yes, we offer emergency services available 24/7. Our regular office hours are Monday to Friday, 8:00 AM to 6:00 PM, but we have staff on call for emergencies outside these hours."
    },
    {
      question: "Can I meet the nurse before services begin?",
      answer: "Absolutely! We encourage an initial consultation where you can meet the assigned nurse, discuss care plans, and ensure it's a good fit. We believe in building trust and comfort from the start."
    },
    {
      question: "What if I'm not satisfied with the service?",
      answer: "Your satisfaction is our priority. If you have any concerns, please contact us immediately. We'll work with you to address any issues and ensure you receive the quality care you deserve."
    },
    {
      question: "Do you work with doctors and hospitals?",
      answer: "Yes, we coordinate with your doctor and healthcare providers to ensure continuity of care. We can communicate with medical professionals and follow prescribed care plans."
    },
    {
      question: "How do you ensure patient privacy and confidentiality?",
      answer: "We take patient privacy very seriously. All our staff are trained on confidentiality protocols, and we follow strict privacy guidelines. Your personal and medical information is kept confidential and secure."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <main>
      <section className="faq-hero">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p className="hero-subtitle">
            Find answers to common questions about our home care services
          </p>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container">
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openIndex === index ? 'open' : ''}`}
              >
                <button 
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-cta">
        <div className="container">
          <h2>Still have questions?</h2>
          <p>We're here to help. Contact us and we'll be happy to answer any questions you may have.</p>
          <a href="/contact" className="btn btn-primary">Contact Us</a>
        </div>
      </section>
    </main>
  )
}

export default FAQ



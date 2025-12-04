import './Testimonials.css'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Mukasa",
      role: "Daughter of Client",
      avatar: "SM",
      rating: 5,
      text: "The care provided by Home Health Care Nurses has been exceptional. The nurses are compassionate, professional, and truly care about my mother's wellbeing. We couldn't be happier with the service.",
      image: null
    },
    {
      name: "James Kato",
      role: "Client",
      avatar: "JK",
      rating: 5,
      text: "After my surgery, having a professional nurse come to my home made all the difference. The recovery was smooth, and I felt supported every step of the way. Highly recommend!",
      image: null
    },
    {
      name: "Agnes Nakato",
      role: "Family Member",
      avatar: "AN",
      rating: 5,
      text: "The team's dedication to providing quality care is evident in everything they do. They've become like family to us, and we're grateful for their support during this difficult time.",
      image: null
    },
    {
      name: "David Ssemwogerere",
      role: "Son of Client",
      avatar: "DS",
      rating: 5,
      text: "Professional, caring, and reliable. The nurses always arrive on time and provide excellent care. My father's health has improved significantly since we started using their services.",
      image: null
    },
    {
      name: "Ruth Namukasa",
      role: "Client",
      avatar: "RN",
      rating: 5,
      text: "As someone who needed post-operative care, I was impressed by the level of professionalism and compassion. The nurses made me feel comfortable and cared for throughout my recovery.",
      image: null
    },
    {
      name: "Margaret Nalubega",
      role: "Family Member",
      avatar: "MN",
      rating: 5,
      text: "We've been using their services for over a year now, and the consistency and quality of care has been outstanding. The nurses are knowledgeable, patient, and truly understand our needs.",
      image: null
    }
  ]

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating)
  }

  return (
    <main>
      <section className="testimonials-hero">
        <div className="container">
          <h1>What Our Clients Say</h1>
          <p className="hero-subtitle">
            Real stories from families who trust us with their care
          </p>
        </div>
      </section>

      <section className="section testimonials-list">
        <div className="container">
          <div className="testimonials-grid-full">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card-full">
                <div className="testimonial-stars-full">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="testimonial-text-full">
                  "{testimonial.text}"
                </p>
                <div className="testimonial-author-full">
                  <div className="testimonial-avatar-full">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="testimonial-name-full">{testimonial.name}</div>
                    <div className="testimonial-role-full">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Testimonials



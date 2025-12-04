import { useParams, Link } from 'react-router-dom'
import './BlogPost.css'

const BlogPost = () => {
  const { slug } = useParams()

  // In a real app, you'd fetch this from an API
  const post = {
    title: "Understanding Home Care: A Guide for Families",
    date: "March 15, 2025",
    category: "Care Guide",
    content: `
      <p>Home care services have become an essential part of modern healthcare, providing families with professional support in the comfort of their own homes. Whether you're caring for an elderly parent, a loved one recovering from surgery, or someone with chronic health conditions, understanding home care can help you make informed decisions.</p>
      
      <h2>What is Home Care?</h2>
      <p>Home care encompasses a wide range of health and support services delivered in a person's home. These services are designed to help individuals maintain their independence, recover from illness or injury, and manage chronic conditions while staying in familiar surroundings.</p>
      
      <h2>Benefits of Home Care</h2>
      <p>There are numerous advantages to choosing home care services:</p>
      <ul>
        <li><strong>Comfort and Familiarity:</strong> Being in your own home provides emotional comfort and reduces stress.</li>
        <li><strong>Personalized Care:</strong> Care plans are tailored to individual needs and preferences.</li>
        <li><strong>Family Involvement:</strong> Family members can be actively involved in the care process.</li>
        <li><strong>Cost-Effective:</strong> Often more affordable than extended hospital stays or facility care.</li>
        <li><strong>Reduced Risk:</strong> Lower risk of hospital-acquired infections.</li>
      </ul>
      
      <h2>Types of Home Care Services</h2>
      <p>Home care services can include:</p>
      <ul>
        <li>Skilled nursing care</li>
        <li>Personal care assistance</li>
        <li>Medication management</li>
        <li>Physical therapy</li>
        <li>Companionship</li>
        <li>Health monitoring</li>
      </ul>
      
      <h2>Choosing the Right Provider</h2>
      <p>When selecting a home care provider, consider factors such as qualifications, experience, availability, and compatibility with your family's needs. It's important to meet with potential caregivers and ensure they understand your specific requirements.</p>
      
      <p>At Home Health Care Nurses, we're committed to providing compassionate, professional care that supports both patients and their families. Contact us to learn more about how we can help.</p>
    `
  }

  return (
    <main>
      <section className="blog-post-hero">
        <div className="container">
          <Link to="/blog" className="back-link">← Back to Insights</Link>
          <div className="post-meta">
            <span className="post-category">{post.category}</span>
            <span className="post-date">{post.date}</span>
          </div>
          <h1>{post.title}</h1>
        </div>
      </section>

      <article className="section blog-post-content">
        <div className="container">
          <div className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </article>

      <section className="post-cta">
        <div className="container">
          <h2>Need Home Care Services?</h2>
          <p>Contact us today to discuss how we can support you and your family.</p>
          <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
        </div>
      </section>
    </main>
  )
}

export default BlogPost



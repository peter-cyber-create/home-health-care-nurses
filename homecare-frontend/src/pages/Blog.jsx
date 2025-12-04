import { Link } from 'react-router-dom'
import './Blog.css'

const Blog = () => {
  const articles = [
    {
      slug: "understanding-home-care",
      title: "Understanding Home Care: A Guide for Families",
      excerpt: "Learn about the benefits of home care services and how they can support your loved ones in maintaining independence and quality of life.",
      category: "Care Guide",
      date: "March 15, 2025",
      image: null
    },
    {
      slug: "elderly-care-tips",
      title: "Essential Tips for Caring for Elderly Loved Ones",
      excerpt: "Practical advice on providing the best care for elderly family members, including daily routines, medication management, and emotional support.",
      category: "Care Tips",
      date: "March 10, 2025",
      image: null
    },
    {
      slug: "post-surgery-recovery",
      title: "Post-Surgery Recovery at Home: What to Expect",
      excerpt: "A comprehensive guide to post-operative care at home, including wound care, pain management, and when to seek medical attention.",
      category: "Recovery",
      date: "March 5, 2025",
      image: null
    },
    {
      slug: "chronic-disease-management",
      title: "Managing Chronic Diseases at Home",
      excerpt: "How home care services can help manage chronic conditions like diabetes, hypertension, and heart disease effectively.",
      category: "Health",
      date: "February 28, 2025",
      image: null
    },
    {
      slug: "choosing-right-care",
      title: "How to Choose the Right Home Care Provider",
      excerpt: "Key factors to consider when selecting a home care service, including qualifications, experience, and compatibility.",
      category: "Guide",
      date: "February 20, 2025",
      image: null
    },
    {
      slug: "mental-health-elderly",
      title: "Supporting Mental Health in Elderly Care",
      excerpt: "Understanding the importance of mental wellness in elderly care and strategies for promoting emotional wellbeing.",
      category: "Wellness",
      date: "February 15, 2025",
      image: null
    }
  ]

  const categories = ["All", "Care Guide", "Care Tips", "Recovery", "Health", "Guide", "Wellness"]

  return (
    <main>
      <section className="blog-hero">
        <div className="container">
          <h1>Insights & Resources</h1>
          <p className="hero-subtitle">
            Helpful articles and guides to support you and your family's health journey
          </p>
        </div>
      </section>

      <section className="section blog-section">
        <div className="container">
          <div className="blog-categories">
            {categories.map((category, index) => (
              <button key={index} className="category-btn">
                {category}
              </button>
            ))}
          </div>

          <div className="articles-grid">
            {articles.map((article, index) => (
              <Link 
                key={index} 
                to={`/blog/${article.slug}`}
                className="article-card"
              >
                <div className="article-image-placeholder">
                  <div className="article-category-badge">{article.category}</div>
                </div>
                <div className="article-content">
                  <div className="article-meta">
                    <span className="article-date">{article.date}</span>
                  </div>
                  <h2 className="article-title">{article.title}</h2>
                  <p className="article-excerpt">{article.excerpt}</p>
                  <span className="article-link">Read More →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Blog



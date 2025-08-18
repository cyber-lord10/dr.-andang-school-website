import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './Home.css';

const Home = () => {
  const featuredPrograms = [
    {
      id: 'nursing',
      title: 'Nursing',
      icon: '👩‍⚕️',
      description: 'Comprehensive nursing education with hands-on clinical experience',
      duration: '4 Years',
      degree: 'BSN'
    },
    {
      id: 'medicine',
      title: 'Medicine',
      icon: '👨‍⚕️',
      description: 'Rigorous medical training preparing future physicians',
      duration: '6 Years',
      degree: 'MD'
    },
    {
      id: 'pharmacy',
      title: 'Pharmacy',
      icon: '💊',
      description: 'Advanced pharmaceutical sciences and patient care',
      duration: '5 Years',
      degree: 'PharmD'
    },
    {
      id: 'public-health',
      title: 'Public Health',
      icon: '🌍',
      description: 'Population health and community wellness programs',
      duration: '4 Years',
      degree: 'MPH'
    }
  ];

  const stats = [
    { number: '95%', label: 'Graduate Employment Rate' },
    { number: '500+', label: 'Clinical Partners' },
    { number: '50+', label: 'Research Publications' },
    { number: '2000+', label: 'Active Students' }
  ];

  const newsItems = [
    {
      title: 'New Medical Simulation Center Opens',
      date: 'January 15, 2025',
      excerpt: 'State-of-the-art facility enhances hands-on learning for medical students.',
      category: 'Facilities'
    },
    {
      title: 'Research Grant Awarded for Cancer Study',
      date: 'January 10, 2025',
      excerpt: 'Faculty receives $2M grant for innovative cancer treatment research.',
      category: 'Research'
    },
    {
      title: 'Student Wins National Nursing Award',
      date: 'January 8, 2025',
      excerpt: 'Senior nursing student recognized for outstanding clinical performance.',
      category: 'Student Success'
    }
  ];

  return (
    <div className="home">
      <SEO 
        title="Home"
        description="Prepare for a rewarding career in healthcare with our comprehensive programs, experienced faculty, and state-of-the-art facilities. Join the next generation of healthcare professionals."
        keywords={['healthcare education', 'medical school', 'nursing programs', 'pharmacy school', 'public health', 'health sciences institute']}
        url="/"
      />
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Excellence in Healthcare Education</h1>
            <p>Prepare for a rewarding career in healthcare with our comprehensive programs, experienced faculty, and state-of-the-art facilities. Join the next generation of healthcare professionals.</p>
            <div className="hero-buttons">
              <Link to="/programs" className="btn btn-primary">Explore Programs</Link>
              <Link to="/admissions" className="btn btn-secondary">Apply Now</Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-visual">
              <div className="floating-card card-1">
                <span className="card-icon">👩‍⚕️</span>
                <span className="card-text">Nursing</span>
              </div>
              <div className="floating-card card-2">
                <span className="card-icon">👨‍⚕️</span>
                <span className="card-text">Medicine</span>
              </div>
              <div className="floating-card card-3">
                <span className="card-icon">💊</span>
                <span className="card-text">Pharmacy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="programs-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Academic Programs</h2>
            <p>Discover our comprehensive range of healthcare education programs designed to prepare you for success in the medical field.</p>
          </div>
          <div className="programs-grid">
            {featuredPrograms.map((program) => (
              <div key={program.id} className="program-card">
                <div className="program-icon">{program.icon}</div>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <div className="program-details">
                  <span className="program-duration">{program.duration}</span>
                  <span className="program-degree">{program.degree}</span>
                </div>
                <Link to={`/programs#${program.id}`} className="program-link">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
          <div className="section-footer">
            <Link to="/programs" className="btn btn-outline">View All Programs</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Health Sciences Institute?</h2>
            <p>Experience the difference of a world-class healthcare education institution.</p>
          </div>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🎓</div>
              <h3>Expert Faculty</h3>
              <p>Learn from experienced healthcare professionals and researchers who are leaders in their fields.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🏥</div>
              <h3>Clinical Experience</h3>
              <p>Gain hands-on experience through partnerships with leading hospitals and healthcare facilities.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔬</div>
              <h3>Research Opportunities</h3>
              <p>Participate in cutting-edge research projects and contribute to medical advancements.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🌍</div>
              <h3>Global Network</h3>
              <p>Connect with healthcare professionals worldwide through our extensive alumni network.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="news-section">
        <div className="container">
          <div className="section-header">
            <h2>Latest News & Updates</h2>
            <p>Stay informed about the latest developments at our institute.</p>
          </div>
          <div className="news-grid">
            {newsItems.map((item, index) => (
              <div key={index} className="news-card">
                <div className="news-category">{item.category}</div>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <div className="news-meta">
                  <span className="news-date">{item.date}</span>
                  <Link to="/news" className="news-link">Read More →</Link>
                </div>
              </div>
            ))}
          </div>
          <div className="section-footer">
            <Link to="/news" className="btn btn-outline">View All News</Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Healthcare Journey?</h2>
            <p>Join thousands of successful healthcare professionals who began their careers at Health Sciences Institute.</p>
            <div className="cta-buttons">
              <Link to="/admissions" className="btn btn-primary">Apply for Admission</Link>
              <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

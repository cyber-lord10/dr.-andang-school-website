import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './About.css';

const About = () => {
  const values = [
    {
      icon: '🎯',
      title: 'Excellence',
      description: 'We strive for the highest standards in education, research, and healthcare delivery.'
    },
    {
      icon: '🤝',
      title: 'Integrity',
      description: 'We uphold ethical principles and maintain transparency in all our endeavors.'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'We embrace new ideas and technologies to advance healthcare education.'
    },
    {
      icon: '🌍',
      title: 'Diversity',
      description: 'We celebrate and respect the diversity of our students, faculty, and community.'
    },
    {
      icon: '❤️',
      title: 'Compassion',
      description: 'We foster empathy and care in all our interactions and educational programs.'
    },
    {
      icon: '🔬',
      title: 'Research',
      description: 'We advance knowledge through rigorous research and evidence-based practices.'
    }
  ];

  const leadership = [
    {
      name: 'Dr. Sarah Johnson',
      position: 'President & CEO',
      image: '👩‍⚕️',
      bio: 'Dr. Johnson has over 20 years of experience in healthcare education and administration.',
      education: 'MD, PhD in Medical Education'
    },
    {
      name: 'Dr. Michael Chen',
      position: 'Vice President of Academic Affairs',
      image: '👨‍⚕️',
      bio: 'Dr. Chen leads our academic programs and ensures educational excellence.',
      education: 'PhD in Health Sciences, MBA'
    },
    {
      name: 'Dr. Emily Rodriguez',
      position: 'Dean of Nursing',
      image: '👩‍⚕️',
      bio: 'Dr. Rodriguez oversees our nursing programs and clinical partnerships.',
      education: 'DNP, MSN, RN'
    },
    {
      name: 'Dr. James Wilson',
      position: 'Dean of Medicine',
      image: '👨‍⚕️',
      bio: 'Dr. Wilson leads our medical education programs and research initiatives.',
      education: 'MD, PhD in Biomedical Sciences'
    }
  ];

  const milestones = [
    {
      year: '1995',
      title: 'Institute Founded',
      description: 'Health Sciences Institute established with a vision to transform healthcare education.'
    },
    {
      year: '2000',
      title: 'First Graduating Class',
      description: 'Our first cohort of nursing students graduated with 100% employment rate.'
    },
    {
      year: '2005',
      title: 'Medical Program Launch',
      description: 'Expanded to include comprehensive medical education programs.'
    },
    {
      year: '2010',
      title: 'Research Center Established',
      description: 'Opened state-of-the-art research facilities for medical innovation.'
    },
    {
      year: '2015',
      title: 'International Recognition',
      description: 'Achieved accreditation from international healthcare education bodies.'
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Launched comprehensive online learning platforms and virtual labs.'
    },
    {
      year: '2025',
      title: '30th Anniversary',
      description: 'Celebrating three decades of excellence in healthcare education.'
    }
  ];

  return (
    <div className="about">
      <SEO 
        title="About Us"
        description="Learn about Health Sciences Institute's mission, values, leadership team, and 25+ year history of excellence in healthcare education. Discover our commitment to innovation, diversity, and compassionate care."
        keywords={['healthcare education', 'medical school', 'nursing programs', 'health sciences institute', 'about us', 'mission', 'values', 'leadership']}
        url="/about"
      />
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1>About Health Sciences Institute</h1>
            <p>For three decades, we have been at the forefront of healthcare education, preparing the next generation of medical professionals to meet the evolving challenges of the healthcare industry.</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card">
              <div className="card-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>To provide exceptional healthcare education that prepares compassionate, competent, and innovative healthcare professionals who are committed to improving the health and well-being of individuals and communities worldwide.</p>
            </div>
            <div className="vision-card">
              <div className="card-icon">🔮</div>
              <h2>Our Vision</h2>
              <p>To be the leading institution in healthcare education, recognized globally for excellence in teaching, research, and community service, while advancing the frontiers of medical knowledge and practice.</p>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="history-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Journey Through Time</h2>
            <p>Discover the milestones that have shaped our institution's legacy of excellence.</p>
          </div>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Core Values</h2>
            <p>The principles that guide everything we do at Health Sciences Institute.</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="leadership-section">
        <div className="container">
          <div className="section-header">
            <h2>Leadership Team</h2>
            <p>Meet the dedicated professionals who guide our institution's mission and vision.</p>
          </div>
          <div className="leadership-grid">
            {leadership.map((leader, index) => (
              <div key={index} className="leader-card">
                <div className="leader-image">{leader.image}</div>
                <div className="leader-info">
                  <h3>{leader.name}</h3>
                  <h4>{leader.position}</h4>
                  <p className="leader-bio">{leader.bio}</p>
                  <p className="leader-education"><strong>Education:</strong> {leader.education}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation & Recognition */}
      <section className="accreditation-section">
        <div className="container">
          <div className="section-header">
            <h2>Accreditation & Recognition</h2>
            <p>Our commitment to excellence is recognized by leading accrediting bodies.</p>
          </div>
          <div className="accreditation-content">
            <div className="accreditation-text">
              <h3>Nationally Accredited</h3>
              <p>Health Sciences Institute is fully accredited by the National Healthcare Education Accreditation Council (NHEAC) and maintains the highest standards of educational quality.</p>
              <ul>
                <li>✅ Nursing Program Accreditation</li>
                <li>✅ Medical Education Accreditation</li>
                <li>✅ Pharmacy Program Accreditation</li>
                <li>✅ Research Institution Recognition</li>
              </ul>
            </div>
            <div className="accreditation-visual">
              <div className="accreditation-badges">
                <div className="badge">🏆</div>
                <div className="badge">⭐</div>
                <div className="badge">🏅</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Our Legacy of Excellence</h2>
            <p>Become part of our community and contribute to the future of healthcare education.</p>
            <div className="cta-buttons">
              <Link to="/admissions" className="btn btn-primary">Apply Now</Link>
              <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

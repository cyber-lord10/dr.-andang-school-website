import React, { useState } from 'react';
import SEO from '../components/SEO';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Address',
      details: [
        '123 Health Sciences Blvd',
        'Medical District',
        'City, State 12345'
      ]
    },
    {
      icon: '📞',
      title: 'Phone',
      details: [
        '+1 (555) 123-4567',
        '+1 (555) 123-4568'
      ]
    },
    {
      icon: '✉️',
      title: 'Email',
      details: [
        'info@healthsciences.edu',
        'admissions@healthsciences.edu'
      ]
    },
    {
      icon: '🕒',
      title: 'Office Hours',
      details: [
        'Monday - Friday: 8:00 AM - 6:00 PM',
        'Saturday: 9:00 AM - 2:00 PM',
        'Sunday: Closed'
      ]
    }
  ];

  const departments = [
    {
      name: 'Admissions Office',
      phone: '+1 (555) 123-4569',
      email: 'admissions@healthsciences.edu'
    },
    {
      name: 'Student Services',
      phone: '+1 (555) 123-4570',
      email: 'studentservices@healthsciences.edu'
    },
    {
      name: 'Financial Aid',
      phone: '+1 (555) 123-4571',
      email: 'financialaid@healthsciences.edu'
    },
    {
      name: 'Academic Affairs',
      phone: '+1 (555) 123-4572',
      email: 'academic@healthsciences.edu'
    }
  ];

  return (
    <div className="contact">
      <SEO 
        title="Contact Us"
        description="Get in touch with Health Sciences Institute. Contact our admissions team, faculty, or general inquiries. Find our location, phone numbers, and email addresses."
        keywords={['contact', 'contact us', 'admissions contact', 'health sciences contact', 'phone number', 'email', 'location', 'directions']}
        url="/contact"
      />
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Contact Us</h1>
            <p>Get in touch with us. We're here to help you with any questions about our programs, admissions, or general inquiries.</p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-info-card">
                <div className="info-icon">{info.icon}</div>
                <h3>{info.title}</h3>
                <div className="info-details">
                  {info.details.map((detail, idx) => (
                    <p key={idx}>{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="main-contact-section">
        <div className="container">
          <div className="contact-layout">
            {/* Contact Form */}
            <div className="contact-form-section">
              <h2>Send Us a Message</h2>
              <p>Fill out the form below and we'll get back to you as soon as possible.</p>
              
              {submitStatus === 'success' && (
                <div className="success-message">
                  <span>✅</span>
                  <p>Thank you for your message! We'll get back to you soon.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="admissions">Admissions Inquiry</option>
                      <option value="programs">Program Information</option>
                      <option value="financial-aid">Financial Aid</option>
                      <option value="student-services">Student Services</option>
                      <option value="general">General Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Please describe your inquiry in detail..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Department Contacts */}
            <div className="department-contacts">
              <h2>Department Contacts</h2>
              <p>Contact specific departments for specialized assistance.</p>
              
              <div className="department-list">
                {departments.map((dept, index) => (
                  <div key={index} className="department-item">
                    <h3>{dept.name}</h3>
                    <div className="dept-contact">
                      <p><span>📞</span> {dept.phone}</p>
                      <p><span>✉️</span> {dept.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <div className="map-content">
            <h2>Visit Our Campus</h2>
            <p>Located in the heart of the medical district, our campus is easily accessible and offers state-of-the-art facilities.</p>
            
            <div className="map-placeholder">
              <div className="map-visual">
                <span>🗺️</span>
                <h3>Interactive Campus Map</h3>
                <p>Click to explore our facilities and campus layout</p>
                <button className="map-btn">View Campus Map</button>
              </div>
            </div>

            <div className="directions">
              <h3>Getting Here</h3>
              <div className="directions-grid">
                <div className="direction-item">
                  <h4>🚗 By Car</h4>
                  <p>Free parking available on campus. Enter from Health Sciences Blvd.</p>
                </div>
                <div className="direction-item">
                  <h4>🚌 By Bus</h4>
                  <p>Bus routes 15, 23, and 45 stop directly in front of the main building.</p>
                </div>
                <div className="direction-item">
                  <h4>🚇 By Train</h4>
                  <p>Medical District Station is a 5-minute walk from campus.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How do I apply for admission?</h3>
              <p>Visit our admissions page or contact the admissions office directly. We'll guide you through the application process step by step.</p>
            </div>
            <div className="faq-item">
              <h3>What are the application deadlines?</h3>
              <p>Application deadlines vary by program. Please check our admissions page for specific dates or contact our admissions office.</p>
            </div>
            <div className="faq-item">
              <h3>Is financial aid available?</h3>
              <p>Yes, we offer various financial aid options including scholarships, grants, and student loans. Contact our financial aid office for details.</p>
            </div>
            <div className="faq-item">
              <h3>Can I schedule a campus tour?</h3>
              <p>Absolutely! We offer guided campus tours throughout the year. Contact our admissions office to schedule your visit.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

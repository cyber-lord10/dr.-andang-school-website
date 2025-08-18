import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './Announcements.css';

const Announcements = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const announcements = [
    {
      id: 1,
      title: 'Spring 2025 Registration Now Open',
      category: 'academic',
      date: 'January 20, 2025',
      priority: 'high',
      content: 'Registration for Spring 2025 semester is now open. All students are encouraged to register early to secure their preferred courses and clinical placements.',
      details: [
        'Registration deadline: February 15, 2025',
        'Course schedules available online',
        'Clinical placement applications due by January 30',
        'Financial aid applications must be submitted by February 1'
      ]
    },
    {
      id: 2,
      title: 'New Medical Simulation Center Grand Opening',
      category: 'facilities',
      date: 'January 18, 2025',
      priority: 'high',
      content: 'Join us for the grand opening of our state-of-the-art Medical Simulation Center. This facility will provide students with advanced training opportunities using the latest medical simulation technology.',
      details: [
        'Grand opening ceremony: February 10, 2025 at 2:00 PM',
        'Open house for students and faculty',
        'Demonstrations of new simulation equipment',
        'Refreshments and networking opportunities'
      ]
    },
    {
      id: 3,
      title: 'Research Grant Awarded for Cancer Treatment Study',
      category: 'research',
      date: 'January 15, 2025',
      priority: 'medium',
      content: 'Our faculty has been awarded a $2.5 million grant from the National Institutes of Health for innovative cancer treatment research. This study will focus on developing new therapeutic approaches.',
      details: [
        'Five-year research project',
        'Collaboration with leading cancer centers',
        'Opportunities for student involvement',
        'Expected to begin in March 2025'
      ]
    },
    {
      id: 4,
      title: 'Student Achievement Awards Ceremony',
      category: 'events',
      date: 'January 12, 2025',
      priority: 'medium',
      content: 'The annual Student Achievement Awards Ceremony will recognize outstanding academic performance, leadership, and community service among our students.',
      details: [
        'Ceremony date: March 15, 2025 at 6:00 PM',
        'Location: Main Auditorium',
        'Nominations open until February 28',
        'Reception following the ceremony'
      ]
    },
    {
      id: 5,
      title: 'Library Extended Hours for Finals Week',
      category: 'academic',
      date: 'January 10, 2025',
      priority: 'low',
      content: 'The library will extend its hours during finals week to provide additional study space and resources for students preparing for their examinations.',
      details: [
        'Extended hours: 7:00 AM - 2:00 AM',
        'Additional study rooms available',
        'Free coffee and snacks provided',
        'Quiet study zones designated'
      ]
    },
    {
      id: 6,
      title: 'Healthcare Career Fair 2025',
      category: 'career',
      date: 'January 8, 2025',
      priority: 'high',
      content: 'Our annual Healthcare Career Fair will bring together leading healthcare organizations and our students for networking and job opportunities.',
      details: [
        'Event date: April 5, 2025',
        'Over 50 healthcare organizations participating',
        'Resume review sessions available',
        'Interview preparation workshops'
      ]
    }
  ];

  const categories = [
    { id: 'all', label: 'All Announcements', count: announcements.length },
    { id: 'academic', label: 'Academic', count: announcements.filter(a => a.category === 'academic').length },
    { id: 'facilities', label: 'Facilities', count: announcements.filter(a => a.category === 'facilities').length },
    { id: 'research', label: 'Research', count: announcements.filter(a => a.category === 'research').length },
    { id: 'events', label: 'Events', count: announcements.filter(a => a.category === 'events').length },
    { id: 'career', label: 'Career', count: announcements.filter(a => a.category === 'career').length }
  ];

  const filteredAnnouncements = activeFilter === 'all' 
    ? announcements 
    : announcements.filter(announcement => announcement.category === activeFilter);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#dc3545';
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'academic': return '🎓';
      case 'facilities': return '🏢';
      case 'research': return '🔬';
      case 'events': return '📅';
      case 'career': return '💼';
      default: return '📢';
    }
  };

  return (
    <div className="announcements">
      <SEO 
        title="Announcements"
        description="Important announcements and updates from Health Sciences Institute. Stay informed about academic deadlines, campus events, policy changes, and institutional news."
        keywords={['announcements', 'updates', 'academic deadlines', 'campus events', 'policy changes', 'institutional news', 'health sciences announcements']}
        url="/announcements"
      />
      {/* Hero Section */}
      <section className="announcements-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Announcements & Updates</h1>
            <p>Stay informed about the latest news, events, and important updates from Health Sciences Institute.</p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <div className="container">
          <div className="filter-buttons">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(category.id)}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements Grid */}
      <section className="announcements-section">
        <div className="container">
          <div className="announcements-grid">
            {filteredAnnouncements.map((announcement) => (
              <div key={announcement.id} className="announcement-card">
                <div className="announcement-header">
                  <div className="announcement-meta">
                    <span className="category-icon">{getCategoryIcon(announcement.category)}</span>
                    <span className="category-label">{announcement.category}</span>
                    <span 
                      className="priority-badge"
                      style={{ backgroundColor: getPriorityColor(announcement.priority) }}
                    >
                      {announcement.priority}
                    </span>
                  </div>
                  <div className="announcement-date">{announcement.date}</div>
                </div>

                <h2 className="announcement-title">{announcement.title}</h2>
                <p className="announcement-content">{announcement.content}</p>

                <div className="announcement-details">
                  <h4>Key Details:</h4>
                  <ul>
                    {announcement.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                </div>

                <div className="announcement-actions">
                  <button className="read-more-btn">Read Full Announcement</button>
                  <button className="share-btn">Share</button>
                </div>
              </div>
            ))}
          </div>

          {filteredAnnouncements.length === 0 && (
            <div className="no-announcements">
              <div className="no-announcements-icon">📭</div>
              <h3>No Announcements Found</h3>
              <p>There are no announcements in this category at the moment. Please check back later or try a different filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Quick Links */}
      <section className="quick-links-section">
        <div className="container">
          <h2>Quick Links</h2>
          <div className="quick-links-grid">
            <div className="quick-link-card">
              <div className="quick-link-icon">📅</div>
              <h3>Academic Calendar</h3>
              <p>View important dates and deadlines for the academic year.</p>
              <Link to="/academic-calendar" className="quick-link-btn">View Calendar</Link>
            </div>
            <div className="quick-link-card">
              <div className="quick-link-icon">📧</div>
              <h3>Subscribe to Updates</h3>
              <p>Get email notifications for new announcements and updates.</p>
              <button className="quick-link-btn">Subscribe</button>
            </div>
            <div className="quick-link-card">
              <div className="quick-link-icon">📱</div>
              <h3>Mobile App</h3>
              <p>Download our mobile app for instant notifications.</p>
              <button className="quick-link-btn">Download App</button>
            </div>
          </div>
        </div>
      </section>

      {/* Archive Section */}
      <section className="archive-section">
        <div className="container">
          <div className="archive-content">
            <h2>Announcement Archive</h2>
            <p>Looking for older announcements? Browse our archive to find past updates and information.</p>
            <div className="archive-actions">
              <button className="archive-btn">Browse Archive</button>
              <button className="search-btn">Search Announcements</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Announcements;

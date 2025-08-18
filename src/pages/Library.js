import React from 'react';
import SEO from '../components/SEO';
import './Library.css';

const Library = () => {
  return (
    <div className="library">
      <SEO 
        title="Library"
        description="Access our comprehensive medical and healthcare library resources. Find research databases, textbooks, journals, and study spaces for Health Sciences Institute students and faculty."
        keywords={['library', 'medical library', 'healthcare resources', 'research databases', 'medical textbooks', 'health sciences library', 'study spaces']}
        url="/library"
      />
      <section className="library-hero">
        <div className="container">
          <h1>Library & Resources</h1>
          <p>Access comprehensive healthcare resources and research materials.</p>
        </div>
      </section>

      <section className="library-services">
        <div className="container">
          <h2>Library Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>📚 Digital Resources</h3>
              <p>Access to online databases, journals, and e-books.</p>
            </div>
            <div className="service-card">
              <h3>🔍 Research Support</h3>
              <p>Librarian assistance for research projects and literature reviews.</p>
            </div>
            <div className="service-card">
              <h3>💻 Study Spaces</h3>
              <p>Quiet study areas and group collaboration spaces.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Library;

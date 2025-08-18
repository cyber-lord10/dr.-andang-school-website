import React from 'react';
import SEO from '../components/SEO';
import './Research.css';

const Research = () => {
  return (
    <div className="research">
      <SEO 
        title="Research"
        description="Advancing healthcare through innovative research and discovery. Explore our biomedical research, clinical trials, and public health initiatives at Health Sciences Institute."
        keywords={['healthcare research', 'biomedical research', 'clinical trials', 'public health research', 'medical research', 'health sciences research']}
        url="/research"
      />
      <section className="research-hero">
        <div className="container">
          <h1>Research</h1>
          <p>Advancing healthcare through innovative research and discovery.</p>
        </div>
      </section>

      <section className="research-areas">
        <div className="container">
          <h2>Research Areas</h2>
          <div className="areas-grid">
            <div className="area-card">
              <h3>🔬 Biomedical Research</h3>
              <p>Cutting-edge research in disease mechanisms and treatment development.</p>
            </div>
            <div className="area-card">
              <h3>🏥 Clinical Trials</h3>
              <p>Patient-centered research to improve healthcare outcomes.</p>
            </div>
            <div className="area-card">
              <h3>🌍 Public Health</h3>
              <p>Population health research and community wellness initiatives.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Research;

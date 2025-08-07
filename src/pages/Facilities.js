import React from 'react';
import './Facilities.css';

const Facilities = () => {
  return (
    <div className="facilities">
      <section className="facilities-hero">
        <div className="container">
          <h1>Campus Facilities</h1>
          <p>State-of-the-art facilities designed to enhance your learning experience.</p>
        </div>
      </section>

      <section className="facilities-overview">
        <div className="container">
          <h2>Our Facilities</h2>
          <div className="facilities-grid">
            <div className="facility-card">
              <h3>🏥 Medical Simulation Center</h3>
              <p>Advanced simulation labs for hands-on clinical training.</p>
            </div>
            <div className="facility-card">
              <h3>🔬 Research Laboratories</h3>
              <p>Cutting-edge research facilities for scientific discovery.</p>
            </div>
            <div className="facility-card">
              <h3>📚 Library & Study Centers</h3>
              <p>Comprehensive library with study spaces and resources.</p>
            </div>
            <div className="facility-card">
              <h3>🏃‍♀️ Student Recreation Center</h3>
              <p>Fitness facilities and recreational activities for students.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Facilities;

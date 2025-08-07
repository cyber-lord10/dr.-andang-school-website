import React from 'react';
import './StudentLife.css';

const StudentLife = () => {
  return (
    <div className="student-life">
      <section className="student-life-hero">
        <div className="container">
          <h1>Student Life</h1>
          <p>Experience a vibrant campus community with diverse activities and opportunities.</p>
        </div>
      </section>

      <section className="campus-activities">
        <div className="container">
          <h2>Campus Activities</h2>
          <div className="activities-grid">
            <div className="activity-card">
              <h3>🎓 Student Organizations</h3>
              <p>Join various clubs and organizations to enhance your college experience.</p>
            </div>
            <div className="activity-card">
              <h3>🏥 Clinical Rotations</h3>
              <p>Gain hands-on experience through clinical placements and rotations.</p>
            </div>
            <div className="activity-card">
              <h3>🎉 Campus Events</h3>
              <p>Participate in social events, workshops, and networking opportunities.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentLife;

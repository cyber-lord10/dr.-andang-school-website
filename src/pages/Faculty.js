import React from 'react';
import './Faculty.css';

const Faculty = () => {
  const faculty = [
    {
      name: 'Dr. Sarah Johnson',
      position: 'Dean of Nursing',
      department: 'Nursing',
      image: '👩‍⚕️',
      education: 'DNP, MSN, RN',
      research: 'Patient Safety, Quality Improvement',
      email: 'sarah.johnson@healthsciences.edu'
    },
    {
      name: 'Dr. Michael Chen',
      position: 'Dean of Medicine',
      department: 'Medicine',
      image: '👨‍⚕️',
      education: 'MD, PhD in Biomedical Sciences',
      research: 'Cardiovascular Medicine, Clinical Trials',
      email: 'michael.chen@healthsciences.edu'
    },
    {
      name: 'Dr. Emily Rodriguez',
      position: 'Dean of Pharmacy',
      department: 'Pharmacy',
      image: '👩‍⚕️',
      education: 'PharmD, PhD in Pharmaceutical Sciences',
      research: 'Drug Development, Clinical Pharmacy',
      email: 'emily.rodriguez@healthsciences.edu'
    }
  ];

  return (
    <div className="faculty">
      <section className="faculty-hero">
        <div className="container">
          <h1>Our Faculty</h1>
          <p>Meet our distinguished faculty members who are leaders in healthcare education and research.</p>
        </div>
      </section>

      <section className="faculty-grid">
        <div className="container">
          <div className="faculty-cards">
            {faculty.map((member, index) => (
              <div key={index} className="faculty-card">
                <div className="faculty-image">{member.image}</div>
                <h3>{member.name}</h3>
                <h4>{member.position}</h4>
                <p className="department">{member.department}</p>
                <p className="education">{member.education}</p>
                <p className="research"><strong>Research:</strong> {member.research}</p>
                <p className="email">{member.email}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faculty;

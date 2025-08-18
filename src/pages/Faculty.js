import React from 'react';
import SEO from '../components/SEO';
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
      <SEO 
        title="Faculty"
        description="Meet our distinguished faculty members who are leaders in healthcare education and research. Our experienced professors bring expertise in nursing, medicine, pharmacy, and public health."
        keywords={['faculty', 'professors', 'healthcare educators', 'nursing faculty', 'medical faculty', 'pharmacy faculty', 'health sciences professors']}
        url="/faculty"
      />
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

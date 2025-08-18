import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './Programs.css';

const Programs = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const programs = [
    {
      id: 'nursing',
      title: 'Bachelor of Science in Nursing (BSN)',
      icon: '👩‍⚕️',
      duration: '4 Years',
      degree: 'BSN',
      category: 'undergraduate',
      description: 'Comprehensive nursing education preparing students for professional nursing practice.',
      overview: 'Our BSN program provides a solid foundation in nursing theory, clinical practice, and patient care. Students develop critical thinking skills and clinical competence through hands-on experience in various healthcare settings.',
      curriculum: [
        'Anatomy and Physiology',
        'Nursing Fundamentals',
        'Health Assessment',
        'Medical-Surgical Nursing',
        'Pediatric Nursing',
        'Mental Health Nursing',
        'Community Health',
        'Nursing Research'
      ],
      careerProspects: [
        'Registered Nurse (RN)',
        'Clinical Nurse Specialist',
        'Nurse Educator',
        'Public Health Nurse',
        'School Nurse'
      ],
      admissionRequirements: [
        'High school diploma or equivalent',
        'Minimum GPA of 3.0',
        'Prerequisite courses in Biology and Chemistry',
        'Personal statement and letters of recommendation',
        'Health and immunization requirements'
      ],
      clinicalHours: '800+ hours',
      accreditation: 'Commission on Collegiate Nursing Education (CCNE)'
    },
    {
      id: 'medicine',
      title: 'Doctor of Medicine (MD)',
      icon: '👨‍⚕️',
      duration: '6 Years',
      degree: 'MD',
      category: 'graduate',
      description: 'Rigorous medical education preparing future physicians for clinical practice.',
      overview: 'Our MD program combines comprehensive medical education with extensive clinical training. Students learn to diagnose, treat, and prevent diseases while developing strong patient communication skills.',
      curriculum: [
        'Medical Biochemistry',
        'Human Anatomy',
        'Physiology',
        'Pathology',
        'Pharmacology',
        'Clinical Medicine',
        'Medical Ethics',
        'Research Methods'
      ],
      careerProspects: [
        'Primary Care Physician',
        'Specialist (Cardiology, Neurology, etc.)',
        'Surgeon',
        'Medical Researcher',
        'Public Health Physician'
      ],
      admissionRequirements: [
        'Bachelor\'s degree in related field',
        'MCAT scores',
        'Strong academic record',
        'Healthcare experience',
        'Letters of recommendation',
        'Interview process'
      ],
      clinicalHours: '2000+ hours',
      accreditation: 'Liaison Committee on Medical Education (LCME)'
    },
    {
      id: 'pharmacy',
      title: 'Doctor of Pharmacy (PharmD)',
      icon: '💊',
      duration: '5 Years',
      degree: 'PharmD',
      category: 'graduate',
      description: 'Advanced pharmaceutical education focusing on medication therapy and patient care.',
      overview: 'Our PharmD program prepares students to become medication therapy experts, providing comprehensive pharmaceutical care and drug information to patients and healthcare teams.',
      curriculum: [
        'Pharmaceutical Chemistry',
        'Pharmacology',
        'Pharmaceutics',
        'Clinical Pharmacy',
        'Drug Information',
        'Pharmacy Law and Ethics',
        'Patient Care Skills',
        'Pharmacy Practice'
      ],
      careerProspects: [
        'Clinical Pharmacist',
        'Hospital Pharmacist',
        'Community Pharmacist',
        'Pharmaceutical Researcher',
        'Pharmacy Manager'
      ],
      admissionRequirements: [
        'Bachelor\'s degree or prerequisite courses',
        'PCAT scores',
        'Strong science background',
        'Letters of recommendation',
        'Personal statement',
        'Interview'
      ],
      clinicalHours: '1500+ hours',
      accreditation: 'Accreditation Council for Pharmacy Education (ACPE)'
    },
    {
      id: 'public-health',
      title: 'Master of Public Health (MPH)',
      icon: '🌍',
      duration: '2 Years',
      degree: 'MPH',
      category: 'graduate',
      description: 'Population health education focusing on community wellness and disease prevention.',
      overview: 'Our MPH program addresses public health challenges through research, policy development, and community intervention strategies. Students learn to improve health outcomes at population levels.',
      curriculum: [
        'Epidemiology',
        'Biostatistics',
        'Health Policy and Management',
        'Environmental Health',
        'Social and Behavioral Sciences',
        'Global Health',
        'Program Planning and Evaluation',
        'Public Health Ethics'
      ],
      careerProspects: [
        'Public Health Administrator',
        'Epidemiologist',
        'Health Policy Analyst',
        'Community Health Worker',
        'Global Health Specialist'
      ],
      admissionRequirements: [
        'Bachelor\'s degree in related field',
        'GRE scores',
        'Relevant work experience',
        'Letters of recommendation',
        'Statement of purpose',
        'Resume/CV'
      ],
      clinicalHours: '400+ hours',
      accreditation: 'Council on Education for Public Health (CEPH)'
    },
    {
      id: 'laboratory',
      title: 'Bachelor of Science in Medical Laboratory Science',
      icon: '🔬',
      duration: '4 Years',
      degree: 'BS MLS',
      category: 'undergraduate',
      description: 'Laboratory science education preparing students for diagnostic testing and research.',
      overview: 'Our MLS program trains students in laboratory techniques, diagnostic procedures, and quality assurance. Graduates play crucial roles in disease diagnosis and treatment monitoring.',
      curriculum: [
        'Clinical Chemistry',
        'Hematology',
        'Microbiology',
        'Immunology',
        'Blood Banking',
        'Molecular Diagnostics',
        'Quality Assurance',
        'Laboratory Management'
      ],
      careerProspects: [
        'Medical Laboratory Scientist',
        'Clinical Laboratory Technician',
        'Research Laboratory Technician',
        'Quality Control Specialist',
        'Laboratory Supervisor'
      ],
      admissionRequirements: [
        'High school diploma or equivalent',
        'Strong background in sciences',
        'Prerequisite courses in Biology and Chemistry',
        'Minimum GPA of 2.8',
        'Health requirements'
      ],
      clinicalHours: '600+ hours',
      accreditation: 'National Accrediting Agency for Clinical Laboratory Sciences (NAACLS)'
    },
    {
      id: 'radiology',
      title: 'Bachelor of Science in Radiologic Technology',
      icon: '📷',
      duration: '4 Years',
      degree: 'BS RT',
      category: 'undergraduate',
      description: 'Radiologic technology education for medical imaging and radiation therapy.',
      overview: 'Our RT program prepares students to perform diagnostic imaging procedures and radiation therapy treatments. Students learn to operate advanced imaging equipment safely and effectively.',
      curriculum: [
        'Radiographic Procedures',
        'Radiation Physics',
        'Patient Care',
        'Medical Imaging Technology',
        'Radiation Safety',
        'Anatomy and Physiology',
        'Pathology',
        'Clinical Practice'
      ],
      careerProspects: [
        'Radiologic Technologist',
        'MRI Technologist',
        'CT Technologist',
        'Radiation Therapist',
        'Medical Imaging Specialist'
      ],
      admissionRequirements: [
        'High school diploma or equivalent',
        'Prerequisite courses in sciences',
        'Minimum GPA of 2.5',
        'Physical requirements',
        'Background check'
      ],
      clinicalHours: '700+ hours',
      accreditation: 'Joint Review Committee on Education in Radiologic Technology (JRCERT)'
    }
  ];

  const filteredPrograms = activeFilter === 'all' 
    ? programs 
    : programs.filter(program => program.category === activeFilter);

  return (
    <div className="programs">
      <SEO 
        title="Academic Programs"
        description="Explore our comprehensive healthcare education programs including Nursing (BSN), Medicine (MD), Pharmacy (PharmD), Public Health (MPH), and Medical Laboratory Science. Find the perfect program for your healthcare career."
        keywords={['nursing programs', 'medical school', 'pharmacy school', 'public health degree', 'medical laboratory science', 'healthcare education', 'BSN', 'MD', 'PharmD', 'MPH']}
        url="/programs"
      />
      {/* Hero Section */}
      <section className="programs-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Academic Programs</h1>
            <p>Discover our comprehensive range of healthcare education programs designed to prepare you for success in the medical field.</p>
          </div>
        </div>
      </section>

      {/* Program Filter */}
      <section className="filter-section">
        <div className="container">
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Programs
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'undergraduate' ? 'active' : ''}`}
              onClick={() => setActiveFilter('undergraduate')}
            >
              Undergraduate
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'graduate' ? 'active' : ''}`}
              onClick={() => setActiveFilter('graduate')}
            >
              Graduate
            </button>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="programs-grid-section">
        <div className="container">
          <div className="programs-grid">
            {filteredPrograms.map((program) => (
              <div key={program.id} className="program-card" id={program.id}>
                <div className="program-header">
                  <div className="program-icon">{program.icon}</div>
                  <div className="program-badge">{program.category}</div>
                </div>
                <h2>{program.title}</h2>
                <p className="program-description">{program.description}</p>
                <div className="program-details">
                  <span className="duration">{program.duration}</span>
                  <span className="degree">{program.degree}</span>
                </div>
                
                <div className="program-content">
                  <div className="content-section">
                    <h3>Overview</h3>
                    <p>{program.overview}</p>
                  </div>

                  <div className="content-section">
                    <h3>Curriculum Highlights</h3>
                    <ul>
                      {program.curriculum.map((course, index) => (
                        <li key={index}>{course}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="content-section">
                    <h3>Career Prospects</h3>
                    <ul>
                      {program.careerProspects.map((career, index) => (
                        <li key={index}>{career}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="content-section">
                    <h3>Admission Requirements</h3>
                    <ul>
                      {program.admissionRequirements.map((requirement, index) => (
                        <li key={index}>{requirement}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="program-stats">
                    <div className="stat">
                      <span className="stat-label">Clinical Hours</span>
                      <span className="stat-value">{program.clinicalHours}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Accreditation</span>
                      <span className="stat-value">{program.accreditation}</span>
                    </div>
                  </div>
                </div>

                <div className="program-actions">
                  <Link to="/admissions" className="btn btn-primary">Apply Now</Link>
                  <Link to="/contact" className="btn btn-outline">Learn More</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="programs-info">
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <div className="info-icon">🎓</div>
              <h3>Academic Excellence</h3>
              <p>Our programs are designed to meet the highest standards of healthcare education, ensuring graduates are well-prepared for their careers.</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🏥</div>
              <h3>Clinical Partnerships</h3>
              <p>Strong partnerships with leading healthcare facilities provide students with valuable hands-on experience in real clinical settings.</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🔬</div>
              <h3>Research Opportunities</h3>
              <p>Students have access to cutting-edge research facilities and opportunities to contribute to medical advancements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="programs-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Healthcare Journey?</h2>
            <p>Choose the program that best fits your career goals and take the first step toward becoming a healthcare professional.</p>
            <div className="cta-buttons">
              <Link to="/admissions" className="btn btn-primary">Apply for Admission</Link>
              <Link to="/contact" className="btn btn-secondary">Schedule a Visit</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;

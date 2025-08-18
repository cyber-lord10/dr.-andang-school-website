import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './Admissions.css';

const Admissions = () => {
  const applicationSteps = [
    {
      step: 1,
      title: 'Research Programs',
      description: 'Explore our academic programs and determine which one aligns with your career goals.',
      icon: '🔍'
    },
    {
      step: 2,
      title: 'Check Requirements',
      description: 'Review admission requirements and ensure you meet all prerequisites for your chosen program.',
      icon: '📋'
    },
    {
      step: 3,
      title: 'Submit Application',
      description: 'Complete the online application form and submit all required documents.',
      icon: '📝'
    },
    {
      step: 4,
      title: 'Pay Application Fee',
      description: 'Submit the non-refundable application fee to process your application.',
      icon: '💳'
    },
    {
      step: 5,
      title: 'Interview Process',
      description: 'Participate in an interview with faculty members (if required for your program).',
      icon: '👥'
    },
    {
      step: 6,
      title: 'Receive Decision',
      description: 'Receive your admission decision and next steps for enrollment.',
      icon: '✅'
    }
  ];

  const requirements = [
    {
      program: 'Nursing (BSN)',
      requirements: [
        'High school diploma or equivalent',
        'Minimum GPA of 3.0',
        'Prerequisite courses: Biology, Chemistry, Math',
        'Personal statement',
        'Letters of recommendation',
        'Health and immunization records'
      ]
    },
    {
      program: 'Medicine (MD)',
      requirements: [
        'Bachelor\'s degree from accredited institution',
        'MCAT scores',
        'Strong academic record (GPA 3.5+)',
        'Healthcare experience',
        'Letters of recommendation',
        'Personal statement and interview'
      ]
    },
    {
      program: 'Pharmacy (PharmD)',
      requirements: [
        'Bachelor\'s degree or prerequisite courses',
        'PCAT scores',
        'Strong science background',
        'Letters of recommendation',
        'Personal statement',
        'Interview'
      ]
    }
  ];

  const deadlines = [
    {
      semester: 'Fall 2025',
      applicationDeadline: 'March 15, 2025',
      documentDeadline: 'April 1, 2025',
      decisionDate: 'May 15, 2025'
    },
    {
      semester: 'Spring 2026',
      applicationDeadline: 'October 15, 2025',
      documentDeadline: 'November 1, 2025',
      decisionDate: 'December 15, 2025'
    }
  ];

  const financialAid = [
    {
      type: 'Scholarships',
      description: 'Merit-based and need-based scholarships available',
      amount: 'Up to $25,000/year',
      eligibility: 'Academic excellence and financial need'
    },
    {
      type: 'Grants',
      description: 'Federal and state grants for eligible students',
      amount: 'Up to $6,000/year',
      eligibility: 'Demonstrated financial need'
    },
    {
      type: 'Student Loans',
      description: 'Federal and private loan options',
      amount: 'Varies by program',
      eligibility: 'Credit check and financial need'
    },
    {
      type: 'Work-Study',
      description: 'Part-time employment opportunities on campus',
      amount: 'Up to $4,000/year',
      eligibility: 'Demonstrated financial need'
    }
  ];

  return (
    <div className="admissions">
      <SEO 
        title="Admissions"
        description="Apply to Health Sciences Institute's healthcare education programs. Learn about admission requirements, application process, deadlines, and financial aid opportunities for Nursing, Medicine, Pharmacy, and Public Health programs."
        keywords={['admissions', 'apply', 'application process', 'admission requirements', 'financial aid', 'scholarships', 'healthcare education', 'nursing school admission', 'medical school admission']}
        url="/admissions"
      />
      {/* Hero Section */}
      <section className="admissions-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Admissions</h1>
            <p>Begin your journey to becoming a healthcare professional. Learn about our admission requirements, application process, and how to apply to Health Sciences Institute.</p>
            <div className="hero-buttons">
              <Link to="/programs" className="btn btn-primary">Explore Programs</Link>
              <button className="btn btn-secondary">Apply Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="application-process">
        <div className="container">
          <div className="section-header">
            <h2>Application Process</h2>
            <p>Follow these steps to complete your application to Health Sciences Institute.</p>
          </div>
          <div className="steps-grid">
            {applicationSteps.map((step) => (
              <div key={step.step} className="step-card">
                <div className="step-number">{step.step}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Requirements */}
      <section className="requirements-section">
        <div className="container">
          <div className="section-header">
            <h2>Admission Requirements</h2>
            <p>Review the specific requirements for your chosen program.</p>
          </div>
          <div className="requirements-grid">
            {requirements.map((program, index) => (
              <div key={index} className="requirement-card">
                <h3>{program.program}</h3>
                <ul>
                  {program.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Deadlines */}
      <section className="deadlines-section">
        <div className="container">
          <div className="section-header">
            <h2>Important Deadlines</h2>
            <p>Mark these important dates on your calendar to ensure timely application submission.</p>
          </div>
          <div className="deadlines-table">
            <div className="table-header">
              <div className="header-cell">Semester</div>
              <div className="header-cell">Application Deadline</div>
              <div className="header-cell">Document Deadline</div>
              <div className="header-cell">Decision Date</div>
            </div>
            {deadlines.map((deadline, index) => (
              <div key={index} className="table-row">
                <div className="table-cell">{deadline.semester}</div>
                <div className="table-cell">{deadline.applicationDeadline}</div>
                <div className="table-cell">{deadline.documentDeadline}</div>
                <div className="table-cell">{deadline.decisionDate}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Aid */}
      <section className="financial-aid-section">
        <div className="container">
          <div className="section-header">
            <h2>Financial Aid & Scholarships</h2>
            <p>We offer various financial aid options to help make your education affordable.</p>
          </div>
          <div className="financial-aid-grid">
            {financialAid.map((aid, index) => (
              <div key={index} className="aid-card">
                <div className="aid-header">
                  <h3>{aid.type}</h3>
                  <div className="aid-amount">{aid.amount}</div>
                </div>
                <p className="aid-description">{aid.description}</p>
                <div className="aid-eligibility">
                  <strong>Eligibility:</strong> {aid.eligibility}
                </div>
              </div>
            ))}
          </div>
          <div className="financial-aid-cta">
            <Link to="/contact" className="btn btn-primary">Contact Financial Aid Office</Link>
          </div>
        </div>
      </section>

      {/* International Students */}
      <section className="international-section">
        <div className="container">
          <div className="international-content">
            <h2>International Students</h2>
            <p>We welcome students from around the world. Learn about additional requirements for international applicants.</p>
            <div className="international-requirements">
              <div className="req-item">
                <h4>English Proficiency</h4>
                <p>TOEFL score of 90+ or IELTS score of 6.5+ required</p>
              </div>
              <div className="req-item">
                <h4>Visa Requirements</h4>
                <p>F-1 student visa required for full-time study</p>
              </div>
              <div className="req-item">
                <h4>Transcript Evaluation</h4>
                <p>International transcripts must be evaluated by approved agencies</p>
              </div>
            </div>
            <Link to="/contact" className="btn btn-outline">Contact International Office</Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions about the admission process.</p>
          </div>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What is the acceptance rate?</h3>
              <p>Our acceptance rate varies by program, typically ranging from 15-30% for competitive programs like Medicine and 40-60% for other programs.</p>
            </div>
            <div className="faq-item">
              <h3>Can I transfer credits?</h3>
              <p>Yes, we accept transfer credits from accredited institutions. Credits must be evaluated and approved by our academic advisors.</p>
            </div>
            <div className="faq-item">
              <h3>Is there an application fee?</h3>
              <p>Yes, there is a non-refundable application fee of $75 for undergraduate programs and $100 for graduate programs.</p>
            </div>
            <div className="faq-item">
              <h3>When will I receive a decision?</h3>
              <p>Decisions are typically released within 6-8 weeks after the application deadline, depending on the program.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="admissions-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Apply?</h2>
            <p>Start your application today and take the first step toward your healthcare career.</p>
            <div className="cta-buttons">
              <button className="btn btn-primary">Start Application</button>
              <Link to="/contact" className="btn btn-secondary">Contact Admissions</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;

import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Health Sciences Institute</h3>
            <p>Excellence in healthcare education since 1995. We are committed to preparing the next generation of healthcare professionals through innovative education, cutting-edge research, and community service.</p>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">🐦</a>
              <a href="#" className="social-link">💼</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/programs">Academic Programs</Link></li>
              <li><Link to="/admissions">Admissions</Link></li>
              <li><Link to="/faculty">Faculty</Link></li>
              <li><Link to="/research">Research</Link></li>
              <li><Link to="/student-life">Student Life</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Academic Programs</h4>
            <ul className="footer-links">
              <li><Link to="/programs#nursing">Nursing</Link></li>
              <li><Link to="/programs#medicine">Medicine</Link></li>
              <li><Link to="/programs#pharmacy">Pharmacy</Link></li>
              <li><Link to="/programs#public-health">Public Health</Link></li>
              <li><Link to="/programs#laboratory">Medical Laboratory</Link></li>
              <li><Link to="/programs#radiology">Radiology</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Information</h4>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <p>123 Health Sciences Blvd</p>
                  <p>Medical District, City 12345</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <p>+1 (555) 123-4567</p>
                  <p>+1 (555) 123-4568</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <div>
                  <p>info@healthsciences.edu</p>
                  <p>admissions@healthsciences.edu</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2025 Health Sciences Institute. All rights reserved.</p>
            <div className="footer-bottom-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/accessibility">Accessibility</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

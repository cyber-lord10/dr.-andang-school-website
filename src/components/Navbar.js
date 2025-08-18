import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { handleKeyDown } from '../utils/accessibility';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target) && 
          toggleRef.current && !toggleRef.current.contains(event.target)) {
        setIsOpen(false);
        setActiveDropdown(null);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Handle keyboard navigation
  const handleMenuKeyDown = (event) => {
    handleKeyDown(event, {
      onEscape: () => {
        setIsOpen(false);
        setActiveDropdown(null);
        toggleRef.current?.focus();
      }
    });
  };

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <div className="logo-container">
            <div className="logo-icon">🏥</div>
            <div className="logo-text">
              <span className="institute-name">Health Sciences Institute</span>
              <span className="institute-tagline">Excellence in Healthcare Education</span>
            </div>
          </div>
        </Link>

        <div 
          ref={menuRef}
          className={`navbar-menu ${isOpen ? 'active' : ''}`}
          role="navigation"
          onKeyDown={handleMenuKeyDown}
        >
          <Link to="/" className={`nav-link ${isActive('/') || isActive('/home') ? 'active' : ''}`}>
            Home
          </Link>

          <div className="nav-dropdown">
            <button 
              className={`nav-link dropdown-toggle ${isActive('/about') ? 'active' : ''}`}
              onClick={() => toggleDropdown('about')}
            >
              About
            </button>
            <div className={`dropdown-menu ${activeDropdown === 'about' ? 'show' : ''}`}>
              <Link to="/about" className="dropdown-item">About Us</Link>
              <Link to="/faculty" className="dropdown-item">Faculty</Link>
              <Link to="/facilities" className="dropdown-item">Facilities</Link>
              <Link to="/research" className="dropdown-item">Research</Link>
            </div>
          </div>

          <div className="nav-dropdown">
            <button 
              className={`nav-link dropdown-toggle ${isActive('/programs') ? 'active' : ''}`}
              onClick={() => toggleDropdown('programs')}
            >
              Programs
            </button>
            <div className={`dropdown-menu ${activeDropdown === 'programs' ? 'show' : ''}`}>
              <Link to="/programs" className="dropdown-item">All Programs</Link>
              <Link to="/programs#nursing" className="dropdown-item">Nursing</Link>
              <Link to="/programs#medicine" className="dropdown-item">Medicine</Link>
              <Link to="/programs#pharmacy" className="dropdown-item">Pharmacy</Link>
              <Link to="/programs#public-health" className="dropdown-item">Public Health</Link>
              <Link to="/programs#laboratory" className="dropdown-item">Medical Laboratory</Link>
            </div>
          </div>

          <div className="nav-dropdown">
            <button 
              className={`nav-link dropdown-toggle ${isActive('/admissions') ? 'active' : ''}`}
              onClick={() => toggleDropdown('admissions')}
            >
              Admissions
            </button>
            <div className={`dropdown-menu ${activeDropdown === 'admissions' ? 'show' : ''}`}>
              <Link to="/admissions" className="dropdown-item">Admission Requirements</Link>
              <Link to="/admissions#application" className="dropdown-item">Application Process</Link>
              <Link to="/admissions#deadlines" className="dropdown-item">Important Dates</Link>
              <Link to="/admissions#financial-aid" className="dropdown-item">Financial Aid</Link>
            </div>
          </div>

          <div className="nav-dropdown">
            <button 
              className={`nav-link dropdown-toggle ${isActive('/student-life') ? 'active' : ''}`}
              onClick={() => toggleDropdown('student-life')}
            >
              Student Life
            </button>
            <div className={`dropdown-menu ${activeDropdown === 'student-life' ? 'show' : ''}`}>
              <Link to="/student-life" className="dropdown-item">Campus Life</Link>
              <Link to="/student-life#clubs" className="dropdown-item">Student Organizations</Link>
              <Link to="/student-life#housing" className="dropdown-item">Housing</Link>
              <Link to="/student-life#services" className="dropdown-item">Student Services</Link>
            </div>
          </div>

          <div className="nav-dropdown">
            <button 
              className={`nav-link dropdown-toggle ${isActive('/news') || isActive('/announcements') ? 'active' : ''}`}
              onClick={() => toggleDropdown('news')}
            >
              News & Events
            </button>
            <div className={`dropdown-menu ${activeDropdown === 'news' ? 'show' : ''}`}>
              <Link to="/news" className="dropdown-item">Latest News</Link>
              <Link to="/announcements" className="dropdown-item">Announcements</Link>
              <Link to="/news#events" className="dropdown-item">Events Calendar</Link>
              <Link to="/news#publications" className="dropdown-item">Publications</Link>
            </div>
          </div>

          <Link to="/library" className={`nav-link ${isActive('/library') ? 'active' : ''}`}>
            Library
          </Link>

          <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>
            Contact
          </Link>
        </div>

        <button 
          ref={toggleRef}
          className="navbar-toggle" 
          onClick={toggleMenu}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="main-menu"
        >
          <span className="bar" aria-hidden="true"></span>
          <span className="bar" aria-hidden="true"></span>
          <span className="bar" aria-hidden="true"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

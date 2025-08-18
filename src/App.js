import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { SkipToMainContent } from './utils/accessibility';
import './App.css';

// Import components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy load pages for better performance
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Programs = React.lazy(() => import('./pages/Programs'));
const Announcements = React.lazy(() => import('./pages/Announcements'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Admissions = React.lazy(() => import('./pages/Admissions'));
const Faculty = React.lazy(() => import('./pages/Faculty'));
const Research = React.lazy(() => import('./pages/Research'));
const StudentLife = React.lazy(() => import('./pages/StudentLife'));
const News = React.lazy(() => import('./pages/News'));
const Library = React.lazy(() => import('./pages/Library'));
const Facilities = React.lazy(() => import('./pages/Facilities'));

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="App">
          <SkipToMainContent />
          <Navbar />
          <main className="main-content" id="main-content" tabIndex="-1">
            <Suspense fallback={
              <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                height: '50vh',
                fontSize: '1.2rem',
                color: '#1e3c72'
              }}>
                <div>Loading...</div>
              </div>
            }>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/programs" element={<Programs />} />
                <Route path="/announcements" element={<Announcements />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/admissions" element={<Admissions />} />
                <Route path="/faculty" element={<Faculty />} />
                <Route path="/research" element={<Research />} />
                <Route path="/student-life" element={<StudentLife />} />
                <Route path="/news" element={<News />} />
                <Route path="/library" exlement={<Library />} />
                <Route path="/facilities" element={<Facilities />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;

import React from 'react';
import SEO from '../components/SEO';
import './News.css';

const News = () => {
  return (
    <div className="news">
      <SEO 
        title="Latest News"
        description="Stay updated with the latest news, events, and announcements from Health Sciences Institute. Read about faculty achievements, student success stories, and institutional developments."
        keywords={['news', 'events', 'announcements', 'healthcare news', 'medical education news', 'student achievements', 'faculty news']}
        url="/news"
      />
      <section className="news-hero">
        <div className="container">
          <h1>Latest News</h1>
          <p>Stay updated with the latest news and developments from Health Sciences Institute.</p>
        </div>
      </section>

      <section className="news-articles">
        <div className="container">
          <h2>Recent Articles</h2>
          <div className="articles-grid">
            <div className="article-card">
              <h3>New Research Grant Awarded</h3>
              <p>Our faculty receives $2.5M grant for innovative cancer treatment research.</p>
              <span className="date">January 15, 2025</span>
            </div>
            <div className="article-card">
              <h3>Student Achievement Awards</h3>
              <p>Annual ceremony recognizes outstanding academic performance and leadership.</p>
              <span className="date">January 12, 2025</span>
            </div>
            <div className="article-card">
              <h3>New Facilities Opening</h3>
              <p>State-of-the-art medical simulation center enhances student learning.</p>
              <span className="date">January 10, 2025</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;

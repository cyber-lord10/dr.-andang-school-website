import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title, 
  description, 
  keywords = [], 
  image = '/logo512.png',
  url = '',
  type = 'website'
}) => {
  const siteTitle = 'Health Sciences Institute';
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const fullUrl = url ? `https://healthsciences.edu${url}` : 'https://healthsciences.edu';
  
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />
      
      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteTitle} />
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional SEO Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content={siteTitle} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />
      
      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/logo192.png" />
      
      {/* Structured Data for Organization */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "name": "Health Sciences Institute",
          "description": "Excellence in healthcare education since 1995. We are committed to preparing the next generation of healthcare professionals through innovative education, cutting-edge research, and community service.",
          "url": "https://healthsciences.edu",
          "logo": "https://healthsciences.edu/logo512.png",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Health Sciences Blvd",
            "addressLocality": "Medical District",
            "addressRegion": "City",
            "postalCode": "12345"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+1-555-123-4567",
            "contactType": "customer service",
            "email": "info@healthsciences.edu"
          },
          "sameAs": [
            "https://facebook.com/healthsciences",
            "https://twitter.com/healthsciences",
            "https://linkedin.com/company/healthsciences"
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEO;

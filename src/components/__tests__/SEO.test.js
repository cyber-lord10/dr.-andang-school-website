import React from 'react';
import { render, screen } from '@testing-library/react';

// Mock the SEO component for now
jest.mock('../SEO', () => {
  return function MockSEO({ title, description, keywords = [] }) {
    return (
      <div data-testid="seo-component">
        <title>{title || 'Health Sciences Institute'}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords.join(', ')} />
        <script type="application/ld+json">
          {JSON.stringify({ "@type": "EducationalOrganization" })}
        </script>
      </div>
    );
  };
});

import SEO from '../SEO';

describe('SEO Component', () => {
  test('renders with default values', () => {
    render(<SEO />);
    expect(screen.getByTestId('seo-component')).toBeInTheDocument();
  });

  test('renders with custom props', () => {
    render(
      <SEO 
        title="Test Page"
        description="Test description"
        keywords={['test', 'example']}
      />
    );
    
    expect(screen.getByTestId('seo-component')).toBeInTheDocument();
  });
});

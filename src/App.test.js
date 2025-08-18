import { render, screen } from '@testing-library/react';

// Mock all dependencies
jest.mock('react-router-dom', () => ({
  BrowserRouter: ({ children }) => <div data-testid="router">{children}</div>,
  Routes: ({ children }) => <div data-testid="routes">{children}</div>,
  Route: ({ element }) => <div data-testid="route">{element}</div>
}));

jest.mock('react-helmet-async', () => ({
  HelmetProvider: ({ children }) => <div data-testid="helmet-provider">{children}</div>
}));

jest.mock('./utils/accessibility', () => ({
  SkipToMainContent: () => <div data-testid="skip-link">Skip to main content</div>
}));

jest.mock('./components/Navbar', () => {
  return function MockNavbar() {
    return <div data-testid="navbar">Navigation</div>;
  };
});

jest.mock('./components/Footer', () => {
  return function MockFooter() {
    return <div data-testid="footer">Footer</div>;
  };
});

// Mock all page components
const mockPage = () => <div data-testid="page">Page Content</div>;
jest.mock('./pages/Home', () => mockPage);
jest.mock('./pages/About', () => mockPage);
jest.mock('./pages/Programs', () => mockPage);
jest.mock('./pages/Announcements', () => mockPage);
jest.mock('./pages/Contact', () => mockPage);
jest.mock('./pages/Admissions', () => mockPage);
jest.mock('./pages/Faculty', () => mockPage);
jest.mock('./pages/Research', () => mockPage);
jest.mock('./pages/StudentLife', () => mockPage);
jest.mock('./pages/News', () => mockPage);
jest.mock('./pages/Library', () => mockPage);
jest.mock('./pages/Facilities', () => mockPage);

import App from './App';

test('renders app with all main components', () => {
  render(<App />);
  
  expect(screen.getByTestId('router')).toBeInTheDocument();
  expect(screen.getByTestId('helmet-provider')).toBeInTheDocument();
  expect(screen.getByTestId('skip-link')).toBeInTheDocument();
  expect(screen.getByTestId('navbar')).toBeInTheDocument();
  expect(screen.getByTestId('footer')).toBeInTheDocument();
});

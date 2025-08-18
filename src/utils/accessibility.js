// Accessibility utility functions

// Skip to main content link for keyboard navigation
export const SkipToMainContent = () => (
  <a 
    href="#main-content" 
    className="skip-link"
    style={{
      position: 'absolute',
      top: '-40px',
      left: '6px',
      background: '#1e3c72',
      color: 'white',
      padding: '8px',
      textDecoration: 'none',
      borderRadius: '4px',
      zIndex: 10000,
      transition: 'top 0.3s'
    }}
    onFocus={(e) => {
      e.target.style.top = '6px';
    }}
    onBlur={(e) => {
      e.target.style.top = '-40px';
    }}
  >
    Skip to main content
  </a>
);

// Generate unique IDs for form elements
export const generateId = (prefix = 'element') => {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
};

// ARIA live region for announcements
export const createLiveRegion = (id = 'live-region') => {
  const region = document.createElement('div');
  region.id = id;
  region.setAttribute('aria-live', 'polite');
  region.setAttribute('aria-atomic', 'true');
  region.style.position = 'absolute';
  region.style.left = '-10000px';
  region.style.width = '1px';
  region.style.height = '1px';
  region.style.overflow = 'hidden';
  document.body.appendChild(region);
  return region;
};

// Announce message to screen readers
export const announceToScreenReader = (message, id = 'live-region') => {
  let region = document.getElementById(id);
  if (!region) {
    region = createLiveRegion(id);
  }
  region.textContent = message;
  setTimeout(() => {
    region.textContent = '';
  }, 1000);
};

// Focus management utilities
export const trapFocus = (element) => {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];
  
  return {
    firstElement,
    lastElement,
    focusableElements: Array.from(focusableElements)
  };
};

// Keyboard navigation helpers
export const handleKeyDown = (event, handlers) => {
  const { key, shiftKey } = event;
  
  switch (key) {
    case 'Escape':
      handlers.onEscape?.(event);
      break;
    case 'Enter':
    case ' ':
      handlers.onEnter?.(event);
      break;
    case 'Tab':
      if (handlers.onTab) {
        handlers.onTab(event, shiftKey);
      }
      break;
    case 'ArrowDown':
      handlers.onArrowDown?.(event);
      break;
    case 'ArrowUp':
      handlers.onArrowUp?.(event);
      break;
    case 'ArrowLeft':
      handlers.onArrowLeft?.(event);
      break;
    case 'ArrowRight':
      handlers.onArrowRight?.(event);
      break;
    default:
      break;
  }
};

// Color contrast utilities
export const getContrastRatio = (color1, color2) => {
  // Simplified contrast ratio calculation
  // In a real implementation, you'd want a more sophisticated algorithm
  return 4.5; // Placeholder - would calculate actual contrast ratio
};

// Accessibility validation helpers
export const validateAccessibility = (element) => {
  const issues = [];
  
  // Check for alt text on images
  const images = element.querySelectorAll('img');
  images.forEach((img, index) => {
    if (!img.alt && !img.getAttribute('aria-label')) {
      issues.push(`Image ${index + 1} missing alt text or aria-label`);
    }
  });
  
  // Check for form labels
  const inputs = element.querySelectorAll('input, select, textarea');
  inputs.forEach((input, index) => {
    if (!input.id || !element.querySelector(`label[for="${input.id}"]`)) {
      issues.push(`Form control ${index + 1} missing proper label association`);
    }
  });
  
  // Check for heading hierarchy
  const headings = element.querySelectorAll('h1, h2, h3, h4, h5, h6');
  let previousLevel = 0;
  headings.forEach((heading, index) => {
    const level = parseInt(heading.tagName.charAt(1));
    if (level > previousLevel + 1) {
      issues.push(`Heading hierarchy issue: ${heading.tagName} follows ${previousLevel > 0 ? `h${previousLevel}` : 'no heading'}`);
    }
    previousLevel = level;
  });
  
  return issues;
};

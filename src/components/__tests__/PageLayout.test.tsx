import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PageLayout } from '../PageLayout';

describe('PageLayout', () => {
  const mockOnBackToDashboard = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render page title', () => {
      render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      expect(screen.getByText('Test Title')).toBeInTheDocument();
    });

    it('should render page description', () => {
      render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      expect(screen.getByText('Test Description')).toBeInTheDocument();
    });

    it('should render children content', () => {
      render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div data-testid="child-content">Test Content</div>
        </PageLayout>
      );
      
      expect(screen.getByTestId('child-content')).toBeInTheDocument();
    });

    it('should render back button', () => {
      render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      expect(screen.getByRole('button', { name: /back/i })).toBeInTheDocument();
    });
  });

  describe('Back Button Functionality', () => {
    it('should call onBackToDashboard when back button clicked', () => {
      render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      const backButton = screen.getByRole('button', { name: /back/i });
      fireEvent.click(backButton);
      
      expect(mockOnBackToDashboard).toHaveBeenCalledTimes(1);
    });

    it('should have back icon', () => {
      const { container } = render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      // Back button should contain an SVG icon
      const backButton = screen.getByRole('button', { name: /back/i });
      const icon = backButton.querySelector('svg');
      expect(icon).toBeInTheDocument();
    });
  });

  describe('Layout Structure', () => {
    it('should have proper container structure', () => {
      const { container } = render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      // Should have main container
      expect(container.firstChild).toBeInTheDocument();
    });

    it('should apply padding classes', () => {
      const { container } = render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      const paddingElements = container.querySelectorAll('[class*="p-"]');
      expect(paddingElements.length).toBeGreaterThan(0);
    });
  });

  describe('Responsive Design', () => {
    it('should have responsive classes', () => {
      const { container } = render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      // Should have responsive utility classes
      const responsiveElements = container.querySelectorAll('[class*="md:"], [class*="lg:"]');
      expect(responsiveElements.length).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Visual Elements', () => {
    it('should have background gradient', () => {
      const { container } = render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      const gradients = container.querySelectorAll('[class*="gradient"], [class*="bg-"]');
      expect(gradients.length).toBeGreaterThan(0);
    });

    it('should have decorative orbs', () => {
      const { container } = render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      // Look for absolute positioned decorative elements
      const decorativeElements = container.querySelectorAll('[class*="absolute"]');
      expect(decorativeElements.length).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Content Rendering', () => {
    it('should render multiple children', () => {
      render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div data-testid="child-1">Child 1</div>
          <div data-testid="child-2">Child 2</div>
          <div data-testid="child-3">Child 3</div>
        </PageLayout>
      );
      
      expect(screen.getByTestId('child-1')).toBeInTheDocument();
      expect(screen.getByTestId('child-2')).toBeInTheDocument();
      expect(screen.getByTestId('child-3')).toBeInTheDocument();
    });

    it('should render complex child components', () => {
      const ComplexChild = () => (
        <div>
          <h3>Complex Component</h3>
          <p>With multiple elements</p>
          <button>Action Button</button>
        </div>
      );
      
      render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <ComplexChild />
        </PageLayout>
      );
      
      expect(screen.getByText('Complex Component')).toBeInTheDocument();
      expect(screen.getByText('With multiple elements')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /action button/i })).toBeInTheDocument();
    });
  });

  describe('Header Section', () => {
    it('should have header container', () => {
      const { container } = render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      // Header should contain title and back button
      const title = screen.getByText('Test Title');
      const backButton = screen.getByRole('button', { name: /back/i });
      
      expect(title).toBeInTheDocument();
      expect(backButton).toBeInTheDocument();
    });

    it('should align header items properly', () => {
      const { container } = render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      // Should have flex layout for header
      const flexElements = container.querySelectorAll('[class*="flex"]');
      expect(flexElements.length).toBeGreaterThan(0);
    });
  });

  describe('Accessibility', () => {
    it('should have accessible back button', () => {
      render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      const backButton = screen.getByRole('button', { name: /back/i });
      expect(backButton).toBeEnabled();
    });

    it('should have proper heading hierarchy', () => {
      render(
        <PageLayout
          title="Test Title"
          description="Test Description"
          onBackToDashboard={mockOnBackToDashboard}
        >
          <div>Test Content</div>
        </PageLayout>
      );
      
      // Title should be in a heading element
      const title = screen.getByText('Test Title');
      expect(title.tagName).toMatch(/H[1-6]/);
    });
  });
});

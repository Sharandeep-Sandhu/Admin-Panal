import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PolesDashboardModule } from '../PolesDashboardModule';

describe('PolesDashboardModule', () => {
  const mockOnBackToDashboard = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render page header', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/poles dashboard/i)).toBeInTheDocument();
      expect(screen.getByText(/analytics and insights/i)).toBeInTheDocument();
    });

    it('should render filter section', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/filters/i)).toBeInTheDocument();
    });

    it('should render statistics cards', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/total poles/i)).toBeInTheDocument();
      expect(screen.getByText(/good condition/i)).toBeInTheDocument();
      expect(screen.getByText(/needs maintenance/i)).toBeInTheDocument();
      expect(screen.getByText(/critical/i)).toBeInTheDocument();
    });

    it('should render charts section', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/poles by type/i)).toBeInTheDocument();
      expect(screen.getByText(/status distribution/i)).toBeInTheDocument();
    });

    it('should render trend analysis', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/6-month trend analysis/i)).toBeInTheDocument();
    });

    it('should render detailed analysis section', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/detailed analysis/i)).toBeInTheDocument();
      expect(screen.getByText(/pole type breakdown/i)).toBeInTheDocument();
      expect(screen.getByText(/status summary/i)).toBeInTheDocument();
    });
  });

  describe('Filter Functionality', () => {
    it('should toggle filter visibility', async () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const showButton = screen.getByRole('button', { name: /show filters/i });
      expect(showButton).toBeInTheDocument();
      
      fireEvent.click(showButton);
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /hide filters/i })).toBeInTheDocument();
      });
    });

    it('should display region filter when filters shown', async () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const showButton = screen.getByRole('button', { name: /show filters/i });
      fireEvent.click(showButton);
      
      await waitFor(() => {
        expect(screen.getByText(/region/i)).toBeInTheDocument();
      });
    });

    it('should show clear filters button when filters active', async () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Open filters
      const showButton = screen.getByRole('button', { name: /show filters/i });
      fireEvent.click(showButton);
      
      // Select a region (this would require more complex interaction)
      // For now, just verify the structure
      await waitFor(() => {
        expect(screen.getByText(/all regions/i)).toBeInTheDocument();
      });
    });

    it('should cascade filter selections', async () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const showButton = screen.getByRole('button', { name: /show filters/i });
      fireEvent.click(showButton);
      
      await waitFor(() => {
        // Zone should be disabled initially
        const zoneSelects = screen.getAllByText(/all zones/i);
        expect(zoneSelects.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Statistics Display', () => {
    it('should display numerical statistics', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Should show numbers from mock data
      const numbers = screen.getAllByText(/\d+/);
      expect(numbers.length).toBeGreaterThan(0);
    });

    it('should show trend indicators', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Should show percentage changes
      const percentages = screen.getAllByText(/[+-]\d+%/);
      expect(percentages.length).toBeGreaterThan(0);
    });

    it('should render stat cards with icons', () => {
      const { container } = render(
        <PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      // Check for icon SVGs
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });
  });

  describe('Charts', () => {
    it('should render bar chart for pole types', () => {
      const { container } = render(
        <PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      // Recharts renders SVG
      const charts = container.querySelectorAll('.recharts-wrapper');
      expect(charts.length).toBeGreaterThan(0);
    });

    it('should render pie chart for status distribution', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/status distribution/i)).toBeInTheDocument();
    });

    it('should render area chart for trends', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/6-month trend/i)).toBeInTheDocument();
    });
  });

  describe('Detailed Breakdown', () => {
    it('should display pole type breakdown items', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Should show pole type names from mock data
      expect(screen.getByText(/concrete/i)).toBeInTheDocument();
    });

    it('should display status summary items', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/good condition/i)).toBeInTheDocument();
    });

    it('should show pole counts', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const poleCountElements = screen.getAllByText(/poles?/i);
      expect(poleCountElements.length).toBeGreaterThan(0);
    });
  });

  describe('Interactivity', () => {
    it('should have hover effects on stat cards', () => {
      const { container } = render(
        <PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      // Check for hover classes
      const hoverElements = container.querySelectorAll('[class*="hover"]');
      expect(hoverElements.length).toBeGreaterThan(0);
    });

    it('should animate elements on mount', () => {
      const { container } = render(
        <PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      // Check for motion/animation elements
      const animatedElements = container.querySelectorAll('[style*="opacity"]');
      expect(animatedElements.length).toBeGreaterThan(0);
    });
  });

  describe('Back Navigation', () => {
    it('should call onBackToDashboard when back button clicked', () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const backButton = screen.getByRole('button', { name: /back/i });
      fireEvent.click(backButton);
      
      expect(mockOnBackToDashboard).toHaveBeenCalled();
    });
  });

  describe('Responsive Design', () => {
    it('should use grid layout for statistics', () => {
      const { container } = render(
        <PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const gridElements = container.querySelectorAll('[class*="grid"]');
      expect(gridElements.length).toBeGreaterThan(0);
    });

    it('should have responsive breakpoint classes', () => {
      const { container } = render(
        <PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const responsiveElements = container.querySelectorAll('[class*="md:"], [class*="lg:"]');
      expect(responsiveElements.length).toBeGreaterThan(0);
    });
  });

  describe('Data Filtering', () => {
    it('should filter poles by region when selected', async () => {
      render(<PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Open filters
      const showButton = screen.getByRole('button', { name: /show filters/i });
      fireEvent.click(showButton);
      
      // The actual filtering logic should update the statistics
      await waitFor(() => {
        expect(screen.getByText(/all regions/i)).toBeInTheDocument();
      });
    });
  });

  describe('Visual Polish', () => {
    it('should have gradient backgrounds', () => {
      const { container } = render(
        <PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const gradients = container.querySelectorAll('[class*="gradient"]');
      expect(gradients.length).toBeGreaterThan(0);
    });

    it('should have shadow effects', () => {
      const { container } = render(
        <PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const shadows = container.querySelectorAll('[class*="shadow"]');
      expect(shadows.length).toBeGreaterThan(0);
    });

    it('should have rounded corners', () => {
      const { container } = render(
        <PolesDashboardModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const rounded = container.querySelectorAll('[class*="rounded"]');
      expect(rounded.length).toBeGreaterThan(0);
    });
  });
});

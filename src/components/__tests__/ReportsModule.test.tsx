import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ReportsModule } from '../ReportsModule';
// import { toast } from 'sonner@2.0.3';
import { toast } from "sonner";


// Mock toast
vi.mock('sonner@2.0.3', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn()
  }
}));

describe('ReportsModule', () => {
  const mockOnBackToDashboard = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render page header', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/^reports$/i)).toBeInTheDocument();
      expect(screen.getByText(/generate and download/i)).toBeInTheDocument();
    });

    it('should render all report type cards', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/summary report/i)).toBeInTheDocument();
      expect(screen.getByText(/status report/i)).toBeInTheDocument();
      expect(screen.getByText(/location report/i)).toBeInTheDocument();
      expect(screen.getByText(/maintenance report/i)).toBeInTheDocument();
      expect(screen.getByText(/custom report/i)).toBeInTheDocument();
    });

    it('should render filter sidebar', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/report filters/i)).toBeInTheDocument();
    });

    it('should render report overview statistics', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/report overview/i)).toBeInTheDocument();
      expect(screen.getByText(/total poles/i)).toBeInTheDocument();
    });

    it('should render download options', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/download report/i)).toBeInTheDocument();
      expect(screen.getByText(/pdf document/i)).toBeInTheDocument();
      expect(screen.getByText(/excel spreadsheet/i)).toBeInTheDocument();
      expect(screen.getByText(/csv file/i)).toBeInTheDocument();
    });
  });

  describe('Report Type Selection', () => {
    it('should default to summary report', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Summary report should be selected
      expect(screen.getByText(/overall statistics and summary/i)).toBeInTheDocument();
    });

    it('should switch to status report when clicked', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const statusCard = screen.getByText(/status report/i).closest('div');
      if (statusCard) {
        fireEvent.click(statusCard);
        
        await waitFor(() => {
          expect(screen.getByText(/pole conditions and status/i)).toBeInTheDocument();
        });
      }
    });

    it('should switch to location report when clicked', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const locationCard = screen.getByText(/location report/i).closest('div');
      if (locationCard) {
        fireEvent.click(locationCard);
        
        await waitFor(() => {
          expect(screen.getByText(/geographical distribution/i)).toBeInTheDocument();
        });
      }
    });

    it('should switch to maintenance report when clicked', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const maintenanceCard = screen.getByText(/maintenance report/i).closest('div');
      if (maintenanceCard) {
        fireEvent.click(maintenanceCard);
        
        await waitFor(() => {
          expect(screen.getByText(/poles requiring attention/i)).toBeInTheDocument();
        });
      }
    });

    it('should switch to custom report when clicked', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const customCard = screen.getByText(/custom report/i).closest('div');
      if (customCard) {
        fireEvent.click(customCard);
        
        await waitFor(() => {
          expect(screen.getByText(/custom report builder/i)).toBeInTheDocument();
        });
      }
    });

    it('should show selected indicator on active report', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Should show "Selected" text on summary report (default)
      const selectedIndicators = screen.getAllByText(/selected/i);
      expect(selectedIndicators.length).toBeGreaterThan(0);
    });
  });

  describe('Filter Controls', () => {
    it('should display region filter', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/^region$/i)).toBeInTheDocument();
    });

    it('should display zone filter', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/^zone$/i)).toBeInTheDocument();
    });

    it('should display circle filter', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/^circle$/i)).toBeInTheDocument();
    });

    it('should display division filter', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/^division$/i)).toBeInTheDocument();
    });

    it('should have generate report button', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByRole('button', { name: /generate report/i })).toBeInTheDocument();
    });
  });

  describe('Report Generation', () => {
    it('should show success toast when generating report', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const generateButton = screen.getByRole('button', { name: /generate report/i });
      fireEvent.click(generateButton);
      
      await waitFor(() => {
        expect(toast.success).toHaveBeenCalledWith(expect.stringContaining('Generating'));
      });
    });

    it('should show completion toast after generation', async () => {
      vi.useFakeTimers();
      
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const generateButton = screen.getByRole('button', { name: /generate report/i });
      fireEvent.click(generateButton);
      
      vi.advanceTimersByTime(1500);
      
      await waitFor(() => {
        expect(toast.success).toHaveBeenCalledWith('Report generated successfully!');
      });
      
      vi.useRealTimers();
    });
  });

  describe('Download Functionality', () => {
    it('should download PDF when PDF button clicked', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const pdfButton = screen.getByText(/pdf document/i).closest('button');
      if (pdfButton) {
        fireEvent.click(pdfButton);
        
        await waitFor(() => {
          expect(toast.success).toHaveBeenCalledWith(expect.stringContaining('PDF'));
        });
      }
    });

    it('should download Excel when Excel button clicked', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const excelButton = screen.getByText(/excel spreadsheet/i).closest('button');
      if (excelButton) {
        fireEvent.click(excelButton);
        
        await waitFor(() => {
          expect(toast.success).toHaveBeenCalledWith(expect.stringContaining('EXCEL'));
        });
      }
    });

    it('should download CSV when CSV button clicked', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const csvButton = screen.getByText(/csv file/i).closest('button');
      if (csvButton) {
        fireEvent.click(csvButton);
        
        await waitFor(() => {
          expect(toast.success).toHaveBeenCalledWith(expect.stringContaining('CSV'));
        });
      }
    });
  });

  describe('Report Content Display', () => {
    it('should show summary statistics in summary report', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/total poles/i)).toBeInTheDocument();
      expect(screen.getByText(/good/i)).toBeInTheDocument();
      expect(screen.getByText(/maintenance/i)).toBeInTheDocument();
      expect(screen.getByText(/critical/i)).toBeInTheDocument();
    });

    it('should display charts in summary report', () => {
      const { container } = render(
        <ReportsModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      // Check for chart wrapper elements
      const charts = container.querySelectorAll('.recharts-wrapper');
      expect(charts.length).toBeGreaterThan(0);
    });

    it('should show status details in status report', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const statusCard = screen.getByText(/status report/i).closest('div');
      if (statusCard) {
        fireEvent.click(statusCard);
        
        await waitFor(() => {
          expect(screen.getAllByText(/good condition/i).length).toBeGreaterThan(0);
        });
      }
    });

    it('should show geographical data in location report', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const locationCard = screen.getByText(/location report/i).closest('div');
      if (locationCard) {
        fireEvent.click(locationCard);
        
        await waitFor(() => {
          expect(screen.getByText(/mumbai/i)).toBeInTheDocument();
        });
      }
    });

    it('should show maintenance items in maintenance report', async () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const maintenanceCard = screen.getByText(/maintenance report/i).closest('div');
      if (maintenanceCard) {
        fireEvent.click(maintenanceCard);
        
        await waitFor(() => {
          expect(screen.getByText(/poles requiring attention/i)).toBeInTheDocument();
        });
      }
    });
  });

  describe('Visual Elements', () => {
    it('should have gradient backgrounds', () => {
      const { container } = render(
        <ReportsModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const gradients = container.querySelectorAll('[class*="gradient"]');
      expect(gradients.length).toBeGreaterThan(0);
    });

    it('should have icons for each report type', () => {
      const { container } = render(
        <ReportsModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });

    it('should have hover effects', () => {
      const { container } = render(
        <ReportsModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const hoverElements = container.querySelectorAll('[class*="hover"]');
      expect(hoverElements.length).toBeGreaterThan(0);
    });
  });

  describe('Back Navigation', () => {
    it('should call onBackToDashboard when back button clicked', () => {
      render(<ReportsModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const backButton = screen.getByRole('button', { name: /back/i });
      fireEvent.click(backButton);
      
      expect(mockOnBackToDashboard).toHaveBeenCalled();
    });
  });

  describe('Responsive Design', () => {
    it('should use grid layout', () => {
      const { container } = render(
        <ReportsModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const gridElements = container.querySelectorAll('[class*="grid"]');
      expect(gridElements.length).toBeGreaterThan(0);
    });

    it('should have responsive breakpoints', () => {
      const { container } = render(
        <ReportsModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const responsiveElements = container.querySelectorAll('[class*="md:"], [class*="lg:"]');
      expect(responsiveElements.length).toBeGreaterThan(0);
    });
  });

  describe('Animations', () => {
    it('should animate on report type change', async () => {
      const { container } = render(
        <ReportsModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      const statusCard = screen.getByText(/status report/i).closest('div');
      if (statusCard) {
        fireEvent.click(statusCard);
        
        // Check for animation/motion elements
        await waitFor(() => {
          const animatedElements = container.querySelectorAll('[style*="opacity"]');
          expect(animatedElements.length).toBeGreaterThan(0);
        });
      }
    });

    it('should have entrance animations', () => {
      const { container } = render(
        <ReportsModule onBackToDashboard={mockOnBackToDashboard} />
      );
      
      // Motion components should add style attributes
      const animatedElements = container.querySelectorAll('[style]');
      expect(animatedElements.length).toBeGreaterThan(0);
    });
  });
});

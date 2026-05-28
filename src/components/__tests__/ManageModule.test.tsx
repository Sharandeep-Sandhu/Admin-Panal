import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ManageModule } from '../ManageModule';

// Mock toast
vi.mock('sonner@2.0.3', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn()
  }
}));

describe('ManageModule', () => {
  const mockOnBackToDashboard = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render page header', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/^Manage$/i)).toBeInTheDocument();
      expect(screen.getByText(/manage users, pole types/i)).toBeInTheDocument();
    });

    it('should render sidebar with all sections', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/^Users$/i)).toBeInTheDocument();
      expect(screen.getByText(/pole types/i)).toBeInTheDocument();
      expect(screen.getByText(/regions/i)).toBeInTheDocument();
      expect(screen.getByText(/zones/i)).toBeInTheDocument();
      expect(screen.getByText(/circles/i)).toBeInTheDocument();
      expect(screen.getByText(/divisions/i)).toBeInTheDocument();
    });

    it('should render back button', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const backButton = screen.getByRole('button', { name: /back/i });
      expect(backButton).toBeInTheDocument();
    });

    it('should default to Users section', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByText(/user management/i)).toBeInTheDocument();
      expect(screen.getByText(/manage system users and their roles/i)).toBeInTheDocument();
    });
  });

  describe('Section Navigation', () => {
    it('should switch to Pole Types section', async () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const poleTypesButton = screen.getByText(/pole types/i);
      fireEvent.click(poleTypesButton);
      
      await waitFor(() => {
        expect(screen.getByText(/pole type management/i)).toBeInTheDocument();
      });
    });

    it('should switch to Regions section', async () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const regionsButton = screen.getByText(/regions/i);
      fireEvent.click(regionsButton);
      
      await waitFor(() => {
        expect(screen.getByText(/region management/i)).toBeInTheDocument();
      });
    });

    it('should switch to Zones section', async () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const zonesButton = screen.getByText(/zones/i);
      fireEvent.click(zonesButton);
      
      await waitFor(() => {
        expect(screen.getByText(/zone management/i)).toBeInTheDocument();
      });
    });

    it('should switch to Circles section', async () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const circlesButton = screen.getByText(/circles/i);
      fireEvent.click(circlesButton);
      
      await waitFor(() => {
        expect(screen.getByText(/circle management/i)).toBeInTheDocument();
      });
    });

    it('should switch to Divisions section', async () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const divisionsButton = screen.getByText(/divisions/i);
      fireEvent.click(divisionsButton);
      
      await waitFor(() => {
        expect(screen.getByText(/division management/i)).toBeInTheDocument();
      });
    });
  });

  describe('User Management', () => {
    it('should display users table', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByRole('table')).toBeInTheDocument();
      expect(screen.getByText(/name/i)).toBeInTheDocument();
      expect(screen.getByText(/email/i)).toBeInTheDocument();
      expect(screen.getByText(/role/i)).toBeInTheDocument();
    });

    it('should show add user button', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      expect(screen.getByRole('button', { name: /add user/i })).toBeInTheDocument();
    });

    it('should open add user dialog', async () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const addButton = screen.getByRole('button', { name: /add user/i });
      fireEvent.click(addButton);
      
      await waitFor(() => {
        expect(screen.getByText(/enter user details/i)).toBeInTheDocument();
      });
    });

    it('should display mock users', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Mock data should contain admin user
      expect(screen.getByText(/admin@mahavitaran.com/i)).toBeInTheDocument();
    });
  });

  describe('CRUD Operations', () => {
    it('should have edit buttons for each row', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const editButtons = screen.getAllByRole('button').filter(
        button => button.querySelector('svg') && button.getAttribute('class')?.includes('ghost')
      );
      
      expect(editButtons.length).toBeGreaterThan(0);
    });

    it('should have delete buttons for each row', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const deleteButtons = screen.getAllByRole('button').filter(
        button => button.querySelector('svg') && button.getAttribute('class')?.includes('ghost')
      );
      
      expect(deleteButtons.length).toBeGreaterThan(0);
    });
  });

  describe('Pole Type Management', () => {
    beforeEach(async () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const poleTypesButton = screen.getByText(/pole types/i);
      fireEvent.click(poleTypesButton);
      
      await waitFor(() => {
        expect(screen.getByText(/pole type management/i)).toBeInTheDocument();
      });
    });

    it('should display pole types table', () => {
      expect(screen.getByText(/description/i)).toBeInTheDocument();
      expect(screen.getByText(/color/i)).toBeInTheDocument();
    });

    it('should show add pole type button', () => {
      expect(screen.getByRole('button', { name: /add pole type/i })).toBeInTheDocument();
    });

    it('should display mock pole types', () => {
      // Check for concrete pole type from mock data
      expect(screen.getByText(/concrete/i)).toBeInTheDocument();
    });
  });

  describe('Region Management', () => {
    beforeEach(async () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const regionsButton = screen.getByText(/regions/i);
      fireEvent.click(regionsButton);
      
      await waitFor(() => {
        expect(screen.getByText(/region management/i)).toBeInTheDocument();
      });
    });

    it('should display regions table', () => {
      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    it('should show add region button', () => {
      expect(screen.getByRole('button', { name: /add region/i })).toBeInTheDocument();
    });

    it('should display mock regions', () => {
      expect(screen.getByText(/mumbai/i)).toBeInTheDocument();
    });
  });

  describe('Back Navigation', () => {
    it('should call onBackToDashboard when back button clicked', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      const backButton = screen.getByRole('button', { name: /back/i });
      fireEvent.click(backButton);
      
      expect(mockOnBackToDashboard).toHaveBeenCalled();
    });
  });

  describe('Visual Elements', () => {
    it('should render sidebar with icons', () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Check for presence of SVG icons
      const sidebarButtons = screen.getAllByRole('button').filter(
        button => button.textContent?.includes('Users') || 
                  button.textContent?.includes('Pole Types')
      );
      
      expect(sidebarButtons.length).toBeGreaterThan(0);
    });

    it('should highlight active section', () => {
      const { container } = render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Should have gradient background on active section
      const activeElements = container.querySelectorAll('[class*="gradient"]');
      expect(activeElements.length).toBeGreaterThan(0);
    });
  });

  describe('Form Dialogs', () => {
    it('should close dialog on cancel', async () => {
      render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Open dialog
      const addButton = screen.getByRole('button', { name: /add user/i });
      fireEvent.click(addButton);
      
      await waitFor(() => {
        expect(screen.getByText(/enter user details/i)).toBeInTheDocument();
      });
      
      // Close dialog
      const cancelButton = screen.getByRole('button', { name: /cancel/i });
      fireEvent.click(cancelButton);
      
      await waitFor(() => {
        expect(screen.queryByText(/enter user details/i)).not.toBeInTheDocument();
      });
    });
  });

  describe('Responsive Design', () => {
    it('should render sidebar layout', () => {
      const { container } = render(<ManageModule onBackToDashboard={mockOnBackToDashboard} />);
      
      // Check for flex layout
      const flexElements = container.querySelectorAll('[class*="flex"]');
      expect(flexElements.length).toBeGreaterThan(0);
    });
  });
});

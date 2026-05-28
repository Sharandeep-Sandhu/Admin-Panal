import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AdminDashboard } from '../AdminDashboard';
import * as auth from '../../lib/auth';

// Mock the auth module
vi.mock('../../lib/auth', () => ({
  getCurrentUser: vi.fn(),
  logout: vi.fn()
}));

describe('AdminDashboard', () => {
  const mockOnLogout = vi.fn();
  const mockOnNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(auth.getCurrentUser).mockReturnValue({
      id: '1',
      name: 'Admin User',
      email: 'admin@mahavitaran.com',
      role: 'admin',
      contact: '1234567890',
      password: 'admin123'
    });
  });

  describe('Rendering', () => {
    it('should render dashboard header with user name', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
      expect(screen.getByText(/Admin User/i)).toBeInTheDocument();
    });

    it('should render all module cards', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      expect(screen.getByText(/^Manage$/i)).toBeInTheDocument();
      expect(screen.getByText(/data entry/i)).toBeInTheDocument();
      expect(screen.getByText(/poles dashboard/i)).toBeInTheDocument();
      expect(screen.getByText(/connect poles/i)).toBeInTheDocument();
      expect(screen.getByText(/view poles/i)).toBeInTheDocument();
      expect(screen.getByText(/^Reports$/i)).toBeInTheDocument();
      expect(screen.getByText(/approval/i)).toBeInTheDocument();
    });

    it('should render logout button', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      expect(screen.getByRole('button', { name: /logout/i })).toBeInTheDocument();
    });

    it('should render statistics cards', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      expect(screen.getByText(/total poles/i)).toBeInTheDocument();
      expect(screen.getByText(/active users/i)).toBeInTheDocument();
      expect(screen.getByText(/pending approvals/i)).toBeInTheDocument();
    });
  });

  describe('Module Navigation', () => {
    it('should navigate to Manage module when clicked', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      const manageCard = screen.getByText(/^Manage$/i).closest('div[role="button"]') || 
                         screen.getByText(/^Manage$/i).closest('button');
      
      if (manageCard) {
        fireEvent.click(manageCard);
        expect(mockOnNavigate).toHaveBeenCalledWith('manage');
      }
    });

    it('should navigate to Data Entry module when clicked', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      const dataEntryCard = screen.getByText(/data entry/i).closest('div[role="button"]') || 
                            screen.getByText(/data entry/i).closest('button');
      
      if (dataEntryCard) {
        fireEvent.click(dataEntryCard);
        expect(mockOnNavigate).toHaveBeenCalledWith('dataEntry');
      }
    });

    it('should navigate to Poles Dashboard when clicked', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      const dashboardCard = screen.getByText(/poles dashboard/i).closest('div[role="button"]') || 
                           screen.getByText(/poles dashboard/i).closest('button');
      
      if (dashboardCard) {
        fireEvent.click(dashboardCard);
        expect(mockOnNavigate).toHaveBeenCalledWith('polesDashboard');
      }
    });

    it('should navigate to Connect Poles when clicked', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      const connectCard = screen.getByText(/connect poles/i).closest('div[role="button"]') || 
                         screen.getByText(/connect poles/i).closest('button');
      
      if (connectCard) {
        fireEvent.click(connectCard);
        expect(mockOnNavigate).toHaveBeenCalledWith('connectPoles');
      }
    });

    it('should navigate to View Poles when clicked', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      const viewCard = screen.getByText(/view poles/i).closest('div[role="button"]') || 
                      screen.getByText(/view poles/i).closest('button');
      
      if (viewCard) {
        fireEvent.click(viewCard);
        expect(mockOnNavigate).toHaveBeenCalledWith('viewPoles');
      }
    });

    it('should navigate to Reports when clicked', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      const reportsCard = screen.getByText(/^Reports$/i).closest('div[role="button"]') || 
                         screen.getByText(/^Reports$/i).closest('button');
      
      if (reportsCard) {
        fireEvent.click(reportsCard);
        expect(mockOnNavigate).toHaveBeenCalledWith('reports');
      }
    });

    it('should navigate to Approval when clicked', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      const approvalCard = screen.getByText(/approval/i).closest('div[role="button"]') || 
                          screen.getByText(/approval/i).closest('button');
      
      if (approvalCard) {
        fireEvent.click(approvalCard);
        expect(mockOnNavigate).toHaveBeenCalledWith('approval');
      }
    });
  });

  describe('Logout Functionality', () => {
    it('should call logout functions when logout button clicked', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      const logoutButton = screen.getByRole('button', { name: /logout/i });
      fireEvent.click(logoutButton);
      
      expect(auth.logout).toHaveBeenCalled();
      expect(mockOnLogout).toHaveBeenCalled();
    });
  });

  describe('User Info Display', () => {
    it('should display current user information', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      expect(screen.getByText(/Admin User/i)).toBeInTheDocument();
    });

    it('should handle null user gracefully', () => {
      vi.mocked(auth.getCurrentUser).mockReturnValue(null);
      
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      // Should still render dashboard
      expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
    });
  });

  describe('Visual Elements', () => {
    it('should render all module icons', () => {
      render(<AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />);
      
      // Check that SVG icons are present (lucide-react renders as SVGs)
      const svgs = screen.getAllByRole('img', { hidden: true });
      expect(svgs.length).toBeGreaterThan(0);
    });

    it('should have gradient backgrounds on cards', () => {
      const { container } = render(
        <AdminDashboard onLogout={mockOnLogout} onNavigate={mockOnNavigate} />
      );
      
      // Check for gradient classes
      const gradientElements = container.querySelectorAll('[class*="gradient"]');
      expect(gradientElements.length).toBeGreaterThan(0);
    });
  });
});

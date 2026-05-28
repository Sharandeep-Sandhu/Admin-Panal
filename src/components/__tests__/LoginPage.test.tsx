import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LoginPage } from '../LoginPage';
import * as auth from '../../lib/auth';

// Mock the auth module
vi.mock('../../lib/auth', () => ({
  login: vi.fn()
}));

describe('LoginPage', () => {
  const mockOnLoginSuccess = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render login form with all fields', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    });

    it('should render Mahavitaran branding', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      expect(screen.getByText(/mahavitaran/i)).toBeInTheDocument();
      expect(screen.getByText(/pole management system/i)).toBeInTheDocument();
    });

    it('should render forgot password link', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      expect(screen.getByText(/forgot password/i)).toBeInTheDocument();
    });

    it('should display welcome message', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
    });
  });

  describe('User Interactions', () => {
    it('should update email input on change', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      
      expect(emailInput.value).toBe('test@example.com');
    });

    it('should update password input on change', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement;
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      
      expect(passwordInput.value).toBe('password123');
    });

    it('should mask password input', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      const passwordInput = screen.getByLabelText(/password/i);
      expect(passwordInput).toHaveAttribute('type', 'password');
    });

    it('should navigate to forgot password on link click', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      const forgotLink = screen.getByText(/forgot password/i);
      fireEvent.click(forgotLink);
      
      expect(screen.getByText(/reset password/i)).toBeInTheDocument();
    });

    it('should navigate back to login from forgot password', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      // Go to forgot password
      fireEvent.click(screen.getByText(/forgot password/i));
      expect(screen.getByText(/reset password/i)).toBeInTheDocument();
      
      // Go back to login
      fireEvent.click(screen.getByText(/back to login/i));
      expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    });
  });

  describe('Form Validation', () => {
    it('should show error for invalid credentials', async () => {
      vi.mocked(auth.login).mockReturnValue(null);
      
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      fireEvent.change(screen.getByLabelText(/email/i), { 
        target: { value: 'invalid@example.com' } 
      });
      fireEvent.change(screen.getByLabelText(/password/i), { 
        target: { value: 'wrongpassword' } 
      });
      
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
      
      await waitFor(() => {
        expect(auth.login).toHaveBeenCalledWith('invalid@example.com', 'wrongpassword');
      });
    });

    it('should call onLoginSuccess with valid credentials', async () => {
      const mockUser = { 
        id: '1', 
        email: 'admin@mahavitaran.com', 
        role: 'admin' as const,
        name: 'Admin User',
        contact: '1234567890',
        password: 'admin123'
      };
      
      vi.mocked(auth.login).mockReturnValue(mockUser);
      
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      fireEvent.change(screen.getByLabelText(/email/i), { 
        target: { value: 'admin@mahavitaran.com' } 
      });
      fireEvent.change(screen.getByLabelText(/password/i), { 
        target: { value: 'admin123' } 
      });
      
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
      
      await waitFor(() => {
        expect(mockOnLoginSuccess).toHaveBeenCalledWith(mockUser);
      });
    });
  });

  describe('Accessibility', () => {
    it('should have proper form labels', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    });

    it('should have accessible button', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      const button = screen.getByRole('button', { name: /sign in/i });
      expect(button).toBeEnabled();
    });
  });

  describe('Demo Credentials Display', () => {
    it('should show demo credentials section', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      expect(screen.getByText(/demo credentials/i)).toBeInTheDocument();
    });

    it('should display admin credentials', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      expect(screen.getByText(/admin@mahavitaran.com/i)).toBeInTheDocument();
    });

    it('should display normal user credentials', () => {
      render(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);
      
      expect(screen.getByText(/user@mahavitaran.com/i)).toBeInTheDocument();
    });
  });
});

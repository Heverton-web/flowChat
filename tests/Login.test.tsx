
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Login from '../components/Login';
import { AppProvider } from '../contexts/AppContext';

// Mock authService
vi.mock('../services/authService', () => ({
  signIn: vi.fn(),
}));

import * as authService from '../services/authService';

const MockAppProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <AppProvider>
      {children}
    </AppProvider>
  );
};

describe('Login Component', () => {
  it('renders login form', () => {
    render(
      <MockAppProvider>
        <Login onLogin={vi.fn()} onNavigateToRegister={vi.fn()} />
      </MockAppProvider>
    );

    expect(screen.getByPlaceholderText('nome@empresa.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
    // Check for the "Entrar" button (using getByRole is better for accessibility but text is fine)
    expect(screen.getByText(/Entrar/i)).toBeInTheDocument();
  });

  it('calls onLogin with correct credentials', async () => {
    const mockSignIn = vi.mocked(authService.signIn);
    const mockOnLogin = vi.fn();
    mockSignIn.mockResolvedValue({ id: '123', email: 'test@test.com', role: 'agent' } as any);

    render(
      <MockAppProvider>
        <Login onLogin={mockOnLogin} onNavigateToRegister={vi.fn()} />
      </MockAppProvider>
    );

    fireEvent.change(screen.getByPlaceholderText('nome@empresa.com'), { target: { value: 'test@test.com' } });
    fireEvent.change(screen.getByPlaceholderText('••••••••'), { target: { value: 'password123' } });

    const loginButton = screen.getByText(/Entrar/i).closest('button');
    if (loginButton) fireEvent.click(loginButton);

    // Wait for the async action
    await waitFor(() => {
        expect(mockSignIn).toHaveBeenCalledWith('test@test.com', 'password123');
        expect(mockOnLogin).toHaveBeenCalled();
    });
  });
});

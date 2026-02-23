
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../App';
import * as authService from '../services/authService';

// Mock authService
vi.mock('../services/authService', () => ({
  getCurrentUser: vi.fn().mockResolvedValue(null),
  fetchUserProfile: vi.fn().mockResolvedValue(null),
  signOut: vi.fn(),
}));

describe('App Component', () => {
  it('renders without crashing', async () => {
    render(<App />);
    // Initial state might show loader or login
    // Based on App.tsx, it starts with isAuthLoading = true
    // Then checkSession runs.

    // We expect it to eventually show Login screen because we mocked getCurrentUser to return null
    await waitFor(() => {
       expect(screen.queryByText(/Conectando ao servidor/i)).not.toBeInTheDocument();
    });

    // Check for login screen elements
    // The login screen usually has a button "Entrar" or similar
    // Or check for "Acessar Sistema" which is in the default config for loginTitle
    expect(screen.getByText(/Acessar Sistema/i)).toBeInTheDocument();
  });
});


import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock ResizeObserver
class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.ResizeObserver = ResizeObserver;

// Mock window.scrollTo
window.scrollTo = vi.fn();

// Mock Supabase
vi.mock('../services/supabaseClient', () => ({
  supabase: {
    auth: {
      onAuthStateChange: vi.fn().mockReturnValue({
        data: { subscription: { unsubscribe: vi.fn() } },
      }),
      getSession: vi.fn().mockResolvedValue({ data: { session: null }, error: null }),
      signInWithPassword: vi.fn(),
      signOut: vi.fn(),
    },
    from: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue({ data: null, error: null }),
    insert: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
    delete: vi.fn().mockReturnThis(),
  },
}));

// Mock configService
vi.mock('../services/configService', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/configService')>();
  return {
    ...actual,
    getSystemConfig: vi.fn().mockReturnValue({
      domains: {
        frontend: 'test.com',
        backend: 'api.test.com',
        webhook: 'webhook.test.com'
      },
      branding: {
        appName: 'TestApp',
        primaryColor: '#000000',
        layoutVisibility: {},
        loginBenefits: [],
        landingFeatures: [],
        loginTitle: 'Acessar Sistema',
        loginMessage: 'Entre com suas credenciais',
        landingPageHeadline: 'Headline',
        landingPageSubheadline: 'Subheadline',
        landingTag: 'Tag',
        landingFeaturesTitle: 'Features',
        landingFeaturesSubtitle: 'Subtitle',
        footerText: 'Footer'
      },
      visibility: {
         super_admin: {},
         manager: {},
         agent: {}
      },
      plans: {
        START: {},
        GROWTH: {},
        SCALE: {}
      }
    }),
  };
});

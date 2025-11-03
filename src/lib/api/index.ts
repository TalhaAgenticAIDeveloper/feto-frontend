/**
 * API Module Exports
 * Main entry point for all API services
 */

// Export API client and helpers
export {
  getApiClient,
  apiHelpers,
  STORAGE_KEYS,
  getBaseUrl,
  setBaseUrl,
  updateBaseUrl,
  refreshApiClient,
  testBackendConnection,
} from './config';

// Export auth service
export { authService } from './auth';

// Export app services
export * from './app';

// Export types
export * from './types';

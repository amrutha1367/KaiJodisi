import { DEMO_MODE } from '../config/env';
import { realApi } from './realApi';
import { mockApi } from './mockApi';

// Single entry point for all data access. Pages import `api` and never know which backend is behind it.
export const api = DEMO_MODE ? mockApi : realApi;

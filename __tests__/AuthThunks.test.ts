/**
 * Unit Tests for Redux Auth Thunks & Slice
 */

import { configureStore } from '@reduxjs/toolkit';
import {
  authReducer,
  sendOtpThunk,
  verifyOtpThunk,
  resendOtpThunk,
  logoutThunk,
  loadUserSessionThunk,
  setMobileNumber,
  clearAuthError,
  resetAuthState,
} from '../src/features/auth/store';
import { authApi } from '../src/features/auth/services/authApi';
import { secureToken } from '../src/services/storage/secureToken';
import { storage } from '../src/services/storage/storage';
import { ENV } from '../src/config/env';

jest.mock('../src/features/auth/services/authApi');

describe('Auth Configuration & Environment', () => {
  it('has correct Base API URL and Auth API Path matching requirement', () => {
    expect(ENV.BASE_API_URL).toBeDefined();
    expect(ENV.BASE_API_URL).toMatch(/^http:\/\/[0-9.]+:8000\/api$/);
    expect(ENV.AUTH_LOGIN_ENDPOINT).toBe('/login');
    expect(ENV.AUTH_LOGIN_URL).toBe(`${ENV.BASE_API_URL}/login`);
  });
});

describe('Redux Auth Thunks & Slice', () => {
  let store: ReturnType<typeof createTestStore>;

  const createTestStore = () =>
    configureStore({
      reducer: {
        auth: authReducer,
      },
    });

  beforeEach(() => {
    store = createTestStore();
    jest.clearAllMocks();
  });

  it('handles synchronous actions (setMobileNumber, clearAuthError, resetAuthState)', () => {
    store.dispatch(setMobileNumber('9876543210'));
    expect(store.getState().auth.mobileNumber).toBe('9876543210');

    store.dispatch(clearAuthError());
    expect(store.getState().auth.error).toBeNull();

    store.dispatch(resetAuthState());
    expect(store.getState().auth.otpSent).toBe(false);
  });

  it('dispatches sendOtpThunk successfully', async () => {
    (authApi.sendOtp as jest.Mock).mockResolvedValueOnce({
      success: true,
      message: 'OTP sent successfully to 9876543210',
    });

    const result = await store.dispatch(sendOtpThunk({ mobileNumber: '9876543210' }));

    expect(sendOtpThunk.fulfilled.match(result)).toBe(true);
    const state = store.getState().auth;
    expect(state.loading).toBe(false);
    expect(state.otpSent).toBe(true);
    expect(state.mobileNumber).toBe('9876543210');
    expect(state.statusMessage).toContain('OTP sent successfully');
  });

  it('dispatches sendOtpThunk with error rejection when API fails', async () => {
    (authApi.sendOtp as jest.Mock).mockRejectedValueOnce({
      message: 'Network error or server unreachable',
      statusCode: 500,
    });

    const result = await store.dispatch(sendOtpThunk({ mobileNumber: '9876543210' }));

    expect(sendOtpThunk.rejected.match(result)).toBe(true);
    const state = store.getState().auth;
    expect(state.loading).toBe(false);
    expect(state.otpSent).toBe(false);
    expect(state.error).toBe('Network error or server unreachable');
  });

  it('dispatches verifyOtpThunk successfully and authenticates', async () => {
    const mockToken = 'mock_jwt_token_xyz_123';
    const mockUser = {
      id: 1,
      mobile: '9876543210',
      name: 'Test Saver',
      is_verified: true,
    };

    (authApi.verifyOtp as jest.Mock).mockResolvedValueOnce({
      success: true,
      token: mockToken,
      user: mockUser,
    });

    const result = await store.dispatch(
      verifyOtpThunk({ mobileNumber: '9876543210', otp: '1234' })
    );

    expect(verifyOtpThunk.fulfilled.match(result)).toBe(true);
    const state = store.getState().auth;
    expect(state.isVerifying).toBe(false);
    expect(state.isAuthenticated).toBe(true);
    expect(state.token).toBe(mockToken);
    expect(state.user).toEqual(mockUser);
    expect(state.error).toBeNull();
  });

  it('dispatches resendOtpThunk successfully', async () => {
    (authApi.resendOtp as jest.Mock).mockResolvedValueOnce({
      success: true,
      message: 'New OTP dispatched',
    });

    const result = await store.dispatch(resendOtpThunk({ mobileNumber: '9876543210' }));
    expect(resendOtpThunk.fulfilled.match(result)).toBe(true);
    expect(store.getState().auth.statusMessage).toBe('New OTP dispatched');
  });

  it('dispatches logoutThunk and clears auth state', async () => {
    // First set authenticated
    (authApi.verifyOtp as jest.Mock).mockResolvedValueOnce({
      token: 'token_123',
      user: { name: 'Gold User' },
    });
    await store.dispatch(verifyOtpThunk({ mobileNumber: '9876543210', otp: '1234' }));
    expect(store.getState().auth.isAuthenticated).toBe(true);

    // Now logout
    (authApi.logout as jest.Mock).mockResolvedValueOnce({ success: true });
    await store.dispatch(logoutThunk());

    const state = store.getState().auth;
    expect(state.isAuthenticated).toBe(false);
    expect(state.token).toBeNull();
    expect(state.user).toBeNull();
  });

  it('dispatches loadUserSessionThunk and restores session from token', async () => {
    jest.spyOn(secureToken, 'getToken').mockResolvedValueOnce('saved_token_abc');
    jest.spyOn(storage, 'getObject').mockResolvedValueOnce({ name: 'Persisted User' });

    const result = await store.dispatch(loadUserSessionThunk());

    expect(loadUserSessionThunk.fulfilled.match(result)).toBe(true);
    const state = store.getState().auth;
    expect(state.isAuthenticated).toBe(true);
    expect(state.token).toBe('saved_token_abc');
    expect(state.user?.name).toBe('Persisted User');
  });
});

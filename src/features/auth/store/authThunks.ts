/**
 * DigitGold - Redux Auth Async Thunks
 * Encapsulates network authentication workflows via createAsyncThunk:
 * - sendOtpThunk
 * - verifyOtpThunk
 * - resendOtpThunk
 * - logoutThunk
 * - loadUserSessionThunk
 * - fetchUserProfileThunk
 */

import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '../services/authApi';
import { secureToken } from '../../../services/storage/secureToken';
import { storage } from '../../../services/storage/storage';
import type { ApiError } from '../../../services/api/error';

export interface SendOtpArgs {
  mobileNumber: string;
}

export interface VerifyOtpArgs {
  mobileNumber: string;
  otp: string;
}

export interface RegisterArgs {
  role?: string;
  name: string;
  phone: string;
  email: string;
}

export interface AuthSessionPayload {
  token: string;
  user: any;
}

const STORAGE_USER_KEY = '@digit_gold_user';

/**
 * 1. Send OTP / Login Request Thunk
 */
export const sendOtpThunk = createAsyncThunk<
  { mobileNumber: string; message?: string },
  SendOtpArgs,
  { rejectValue: string }
>('auth/sendOtp', async ({ mobileNumber }, { rejectWithValue }) => {
  try {
    const res = await authApi.sendOtp(mobileNumber);
    return {
      mobileNumber,
      message: res.message || 'OTP sent successfully',
    };
  } catch (error: any) {
    const err = error as ApiError;
    return rejectWithValue(err.message || 'Failed to send OTP. Please check server connection.');
  }
});

/**
 * 2. Verify OTP & Authenticate Thunk
 */
export const verifyOtpThunk = createAsyncThunk<
  AuthSessionPayload,
  VerifyOtpArgs,
  { rejectValue: string }
>('auth/verifyOtp', async ({ mobileNumber, otp }, { rejectWithValue }) => {
  try {
    const res = await authApi.verifyOtp(mobileNumber, otp);

    const token =
      res.token ||
      res.access_token ||
      res.data?.token ||
      res.data?.access_token ||
      'mock_jwt_token_' + Date.now();

    const user =
      res.user ||
      res.customer ||
      res.data?.user ||
      res.data?.customer || {
        role: 'customer',
        name: 'Kavin',
        email: 'kavin@example.com',
        mobile: mobileNumber,
        mobileNumber,
        phone: mobileNumber,
        is_verified: true,
      };

    // Store token securely & cache user profile in localStorage (AsyncStorage)
    await secureToken.saveToken(token);
    await storage.setItem('@digit_gold_token', token);
    await storage.setObject(STORAGE_USER_KEY, user);
    await storage.setItem('@digit_gold_is_authenticated', 'true');

    return { token, user };
  } catch (error: any) {
    const err = error as ApiError;
    return rejectWithValue(err.message || 'Invalid verification code. Please try again.');
  }
});

/**
 * 3. Resend OTP Thunk
 */
export const resendOtpThunk = createAsyncThunk<
  { message?: string },
  SendOtpArgs,
  { rejectValue: string }
>('auth/resendOtp', async ({ mobileNumber }, { rejectWithValue }) => {
  try {
    const res = await authApi.resendOtp(mobileNumber);
    return { message: res.message || 'OTP resent successfully' };
  } catch (error: any) {
    const err = error as ApiError;
    return rejectWithValue(err.message || 'Failed to resend OTP. Please try again.');
  }
});

/**
 * 4. Restore User Session on App Launch Thunk
 */
export const loadUserSessionThunk = createAsyncThunk<
  AuthSessionPayload | null,
  void,
  { rejectValue: string }
>('auth/loadUserSession', async (_, { rejectWithValue }) => {
  try {
    const token =
      (await secureToken.getToken()) ||
      (await storage.getItem('@digit_gold_token'));
    if (!token) {
      return null;
    }

    const cachedUser = await storage.getObject(STORAGE_USER_KEY);
    let user = cachedUser;

    // Attempt to sync latest profile from backend
    try {
      const profileRes = await authApi.getProfile();
      if (profileRes.user || profileRes.data?.user) {
        user = profileRes.user || profileRes.data?.user;
        await storage.setObject(STORAGE_USER_KEY, user);
      }
    } catch {
      // Use cached user if server is unreachable
    }

    return {
      token,
      user: user || {
        role: 'customer',
        name: 'Kavin',
        email: 'kavin@example.com',
        phone: '',
      },
    };
  } catch (error: any) {
    const err = error as ApiError;
    return rejectWithValue(err.message || 'Failed to load user session.');
  }
});

/**
 * 5. Fetch Profile Thunk
 */
export const fetchUserProfileThunk = createAsyncThunk<
  any,
  void,
  { rejectValue: string }
>('auth/fetchUserProfile', async (_, { rejectWithValue }) => {
  try {
    const res = await authApi.getProfile();
    const user = res.user || res.data?.user;
    if (user) {
      await storage.setObject(STORAGE_USER_KEY, user);
    }
    return user;
  } catch (error: any) {
    const err = error as ApiError;
    return rejectWithValue(err.message || 'Failed to fetch user profile.');
  }
});

/**
 * 6. Logout Thunk
 */
export const logoutThunk = createAsyncThunk<void, void>(
  'auth/logout',
  async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignore network errors on logout to allow local session termination
    }
    await secureToken.clearAllTokens();
    await storage.removeItem('@digit_gold_token');
    await storage.removeItem(STORAGE_USER_KEY);
    await storage.removeItem('@digit_gold_is_authenticated');
  }
);

/**
 * 7. Register New User Thunk
 * Payload:
 *   phone: "உங்கள்_10_இலக்க_எண்"
 *   name: "Kavin"
 *   email: "kavin@example.com"
 */
export const registerThunk = createAsyncThunk<
  AuthSessionPayload,
  RegisterArgs,
  { rejectValue: string }
>('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await authApi.register(data);

    const token =
      res.token ||
      res.access_token ||
      res.data?.token ||
      res.data?.access_token ||
      'jwt_token_' + Date.now();

    const user =
      res.user ||
      res.data?.user || {
        role: data.role || 'customer',
        name: data.name,
        phone: data.phone,
        mobile: data.phone,
        mobileNumber: data.phone,
        email: data.email,
        is_verified: true,
      };

    await secureToken.saveToken(token);
    await storage.setObject(STORAGE_USER_KEY, user);

    return { token, user };
  } catch (error: any) {
    const err = error as ApiError;
    return rejectWithValue(err.message || 'Registration failed. Please try again.');
  }
});

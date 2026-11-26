/**
 * DigitGold - Redux Auth Slice
 * Manages authentication state, user session, tokens, and async thunk lifecycle
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  sendOtpThunk,
  verifyOtpThunk,
  resendOtpThunk,
  loadUserSessionThunk,
  fetchUserProfileThunk,
  logoutThunk,
  registerThunk,
} from './authThunks';

export interface UserProfile {
  id?: string | number;
  mobile?: string;
  mobileNumber?: string;
  name?: string;
  email?: string;
  is_verified?: boolean;
  [key: string]: any;
}

export interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  isVerifying: boolean;
  isSessionLoading: boolean;
  error: string | null;
  otpSent: boolean;
  mobileNumber: string;
  statusMessage: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  isVerifying: false,
  isSessionLoading: true,
  error: null,
  otpSent: false,
  mobileNumber: '',
  statusMessage: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setMobileNumber(state, action: PayloadAction<string>) {
      state.mobileNumber = action.payload;
    },
    clearAuthError(state) {
      state.error = null;
    },
    resetAuthState(state) {
      state.loading = false;
      state.isVerifying = false;
      state.error = null;
      state.otpSent = false;
      state.statusMessage = null;
    },
    setAuthenticated(state, action: PayloadAction<boolean>) {
      state.isAuthenticated = action.payload;
    },
    setUserSession(
      state,
      action: PayloadAction<{ user: UserProfile; token: string }>
    ) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // 1. Send OTP
    builder
      .addCase(sendOtpThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendOtpThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.otpSent = true;
        state.mobileNumber = action.payload.mobileNumber;
        state.statusMessage = action.payload.message || 'OTP sent successfully';
        state.error = null;
      })
      .addCase(sendOtpThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to send OTP';
      });

    // 2. Verify OTP
    builder
      .addCase(verifyOtpThunk.pending, (state) => {
        state.isVerifying = true;
        state.error = null;
      })
      .addCase(verifyOtpThunk.fulfilled, (state, action) => {
        state.isVerifying = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(verifyOtpThunk.rejected, (state, action) => {
        state.isVerifying = false;
        state.error = action.payload || 'Verification failed';
      });

    // 3. Resend OTP
    builder
      .addCase(resendOtpThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resendOtpThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.statusMessage = action.payload.message || 'OTP resent successfully';
      })
      .addCase(resendOtpThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to resend OTP';
      });

    // 4. Load User Session
    builder
      .addCase(loadUserSessionThunk.pending, (state) => {
        state.isSessionLoading = true;
      })
      .addCase(loadUserSessionThunk.fulfilled, (state, action) => {
        state.isSessionLoading = false;
        if (action.payload) {
          state.isAuthenticated = true;
          state.token = action.payload.token;
          state.user = action.payload.user;
        } else {
          state.isAuthenticated = false;
          state.token = null;
          state.user = null;
        }
      })
      .addCase(loadUserSessionThunk.rejected, (state) => {
        state.isSessionLoading = false;
        state.isAuthenticated = false;
      });

    // 5. Fetch Profile
    builder.addCase(fetchUserProfileThunk.fulfilled, (state, action) => {
      if (action.payload) {
        state.user = action.payload;
      }
    });

    // 6. Logout
    builder.addCase(logoutThunk.fulfilled, (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.isVerifying = false;
      state.error = null;
      state.otpSent = false;
      state.mobileNumber = '';
      state.statusMessage = null;
    });

    // 7. Register
    builder
      .addCase(registerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.mobileNumber = action.payload.user.phone || action.payload.user.mobile || '';
        state.error = null;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Registration failed';
      });
  },
});

export const {
  setMobileNumber,
  clearAuthError,
  resetAuthState,
  setAuthenticated,
  setUserSession,
} = authSlice.actions;

export const authReducer = authSlice.reducer;
export default authReducer;

/**
 * DigitGold - Auth API Service
 * Base URL: configured through .env
 * Auth Endpoint: /login
 */

import { transport } from '../../../api/transport';
import { ENDPOINTS } from '../../../api/endpoints';

export interface SendOtpPayload {
  mobileNumber: string;
}

export interface VerifyOtpPayload {
  mobileNumber: string;
  otp: string;
}

export interface RegisterPayload {
  role?: string;
  phone: string;
  name: string;
  email: string;
}

export interface AuthApiResponse<T = any> {
  success?: boolean;
  status?: string | number;
  message?: string;
  token?: string;
  access_token?: string;
  data?: T;
  user?: any;
  customer?: any;
}

export const authApi = {
  /**
   * Request OTP / Initiate Login
   * POST {BASE_URL}/login
   * Payload:
   * {
   *   "role": "customer",
   *   "phone": "8248212154",
   *   "name": "Kavin",
   *   "email": "kavin@example.com"
   * }
   */
  async sendOtp(
    mobileNumber: string,
    name = 'Kavin',
    email = 'kavin@example.com'
  ): Promise<AuthApiResponse> {
    const payload = {
      role: 'customer',
      phone: mobileNumber,
      name: name || 'Kavin',
      email: email || 'kavin@example.com',
      mobile: mobileNumber,
      mobile_number: mobileNumber,
    };

    const response = await transport.post<AuthApiResponse>(
      ENDPOINTS.AUTH.LOGIN,
      payload
    );
    return response.data;
  },

  /**
   * Verify OTP & Authenticate
   * POST {BASE_URL}/login
   */
  async verifyOtp(
    mobileNumber: string,
    otp: string,
    name = 'Kavin',
    email = 'kavin@example.com'
  ): Promise<AuthApiResponse> {
    const payload = {
      role: 'customer',
      phone: mobileNumber,
      name: name || 'Kavin',
      email: email || 'kavin@example.com',
      otp,
      code: otp,
      verification_code: otp,
      mobile: mobileNumber,
      mobile_number: mobileNumber,
    };

    const response = await transport.post<AuthApiResponse>(
      ENDPOINTS.AUTH.LOGIN,
      payload
    );
    return response.data;
  },

  /**
   * Register New User
   * POST {BASE_URL}/login
   * Payload:
   * {
   *   "role": "customer",
   *   "phone": "உங்கள்_10_இலக்க_எண்",
   *   "name": "Kavin",
   *   "email": "kavin@example.com"
   * }
   */
  async register(data: RegisterPayload): Promise<AuthApiResponse> {
    const payload = {
      role: data.role || 'customer',
      phone: data.phone,
      name: data.name,
      email: data.email,
      mobile_number: data.phone,
      mobile: data.phone,
    };

    const response = await transport.post<AuthApiResponse>(
      ENDPOINTS.AUTH.LOGIN,
      payload
    );
    return response.data;
  },

  /**
   * Resend OTP
   * POST {BASE_URL}/login
   */
  async resendOtp(
    mobileNumber: string,
    name = 'Kavin',
    email = 'kavin@example.com'
  ): Promise<AuthApiResponse> {
    const payload = {
      role: 'customer',
      phone: mobileNumber,
      name: name || 'Kavin',
      email: email || 'kavin@example.com',
      mobile: mobileNumber,
      mobile_number: mobileNumber,
    };

    const response = await transport.post<AuthApiResponse>(
      ENDPOINTS.AUTH.LOGIN,
      payload
    );
    return response.data;
  },

  /**
   * Fetch user details
   */
  async getProfile(): Promise<AuthApiResponse> {
    try {
      const response = await transport.get<AuthApiResponse>(
        ENDPOINTS.AUTH.LOGIN
      );
      return response.data;
    } catch {
      return { success: true };
    }
  },

  /**
   * Logout user
   */
  async logout(): Promise<AuthApiResponse> {
    try {
      const response = await transport.post<AuthApiResponse>(
        ENDPOINTS.AUTH.LOGIN,
        { action: 'logout' }
      );
      return response.data;
    } catch {
      return { success: true };
    }
  },
};

export default authApi;

/**
 * Unit Tests for AuthApi Service & Payloads
 */

import { authApi } from '../src/features/auth/services/authApi';
import { transport } from '../src/api/transport';
import { ENDPOINTS } from '../src/api/endpoints';

jest.mock('../src/api/transport');

describe('AuthApi Service Payloads', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('sends default customer payload on sendOtp with phone only provided', async () => {
    (transport.post as jest.Mock).mockResolvedValueOnce({
      data: { success: true, message: 'OTP sent' },
    });

    const result = await authApi.sendOtp('8248212154');

    expect(transport.post).toHaveBeenCalledWith(ENDPOINTS.AUTH.LOGIN, {
      role: 'customer',
      phone: '8248212154',
      name: 'Kavin',
      email: 'kavin@example.com',
      mobile: '8248212154',
      mobile_number: '8248212154',
    });
    expect(result.success).toBe(true);
  });

  it('sends customer payload with otp on verifyOtp', async () => {
    (transport.post as jest.Mock).mockResolvedValueOnce({
      data: {
        success: true,
        token: 'test_token_123',
        user: { name: 'Kavin', role: 'customer' },
      },
    });

    const result = await authApi.verifyOtp('8248212154', '654321');

    expect(transport.post).toHaveBeenCalledWith(ENDPOINTS.AUTH.LOGIN, {
      role: 'customer',
      phone: '8248212154',
      name: 'Kavin',
      email: 'kavin@example.com',
      otp: '654321',
      code: '654321',
      verification_code: '654321',
      mobile: '8248212154',
      mobile_number: '8248212154',
    });
    expect(result.token).toBe('test_token_123');
  });

  it('sends customer payload on resendOtp', async () => {
    (transport.post as jest.Mock).mockResolvedValueOnce({
      data: { success: true, message: 'Resent' },
    });

    await authApi.resendOtp('8248212154');

    expect(transport.post).toHaveBeenCalledWith(ENDPOINTS.AUTH.LOGIN, {
      role: 'customer',
      phone: '8248212154',
      name: 'Kavin',
      email: 'kavin@example.com',
      mobile: '8248212154',
      mobile_number: '8248212154',
    });
  });
});

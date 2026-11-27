export const validators = {
  isValidPhone(phone: string): boolean {
    const cleaned = phone.replace(/[^0-9]/g, '');
    return /^[6-9]\d{9}$/.test(cleaned);
  },

  isValidEmail(email: string): boolean {
    const trimmed = email.trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  },

  isValidOtp(otp: string, length = 6): boolean {
    const cleaned = otp.replace(/[^0-9]/g, '');
    return cleaned.length === length;
  },

  isValidAmount(amount: number, min = 10, max = 500000): boolean {
    return Number.isFinite(amount) && amount >= min && amount <= max;
  },

  isNotEmpty(val: string): boolean {
    return val.trim().length > 0;
  },
};

export default validators;

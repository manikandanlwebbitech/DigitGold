/**
 * DigitGold - Login ViewModel (MVVM)
 * Encapsulates mobile number validation, state management, and OTP dispatch via Redux Thunks
 */

import { useState, useCallback } from 'react';
import { useSafeAppDispatch, useSafeAppSelector } from '../../../app/store';
import { sendOtpThunk, setMobileNumber as setReduxMobile } from '../store';

export interface UseLoginViewModelProps {
  onSendOtp?: (mobileNumber: string) => void;
  onDirectLoginSuccess?: () => void;
}

export const useLoginViewModel = ({
  onSendOtp,
  onDirectLoginSuccess,
}: UseLoginViewModelProps = {}) => {
  const dispatch = useSafeAppDispatch();
  const reduxLoading = useSafeAppSelector((state) => state.auth.loading, false);
  const reduxError = useSafeAppSelector((state) => state.auth.error, null);

  const [mobileNumber, setMobileNumber] = useState('');
  const [localLoading, setLocalLoading] = useState(false);
  const [localErrorMessage, setLocalErrorMessage] = useState('');

  const loading = localLoading || reduxLoading;
  const errorMessage = localErrorMessage || reduxError || '';

  const handleMobileChange = useCallback(
    (text: string) => {
      // Digits only, max 10
      const sanitized = text.replace(/[^0-9]/g, '');
      setMobileNumber(sanitized);
      setLocalErrorMessage('');
      if (dispatch) {
        dispatch(setReduxMobile(sanitized));
      }
    },
    [dispatch]
  );

  const handleSendOtp = useCallback(async () => {
    if (mobileNumber.length < 10) {
      setLocalErrorMessage('Please enter a valid 10-digit mobile number');
      return;
    }

    if (dispatch) {
      try {
        setLocalLoading(true);
        const result = await dispatch(sendOtpThunk({ mobileNumber }));
        setLocalLoading(false);

        if (sendOtpThunk.fulfilled.match(result)) {
          onSendOtp?.(mobileNumber);
        } else {
          setLocalErrorMessage(
            result.payload ||
              'Unable to connect to server. Please check your network and API server.'
          );
        }
      } catch (e: any) {
        setLocalLoading(false);
        setLocalErrorMessage(e?.message || 'Failed to send OTP');
      }
    } else {
      // Standalone mode / unit tests fallback
      setLocalLoading(true);
      setTimeout(() => {
        setLocalLoading(false);
        onSendOtp?.(mobileNumber);
      }, 600);
    }
  }, [mobileNumber, dispatch, onSendOtp]);

  const isValid = mobileNumber.length === 10;

  return {
    mobileNumber,
    loading,
    errorMessage,
    isValid,
    handleMobileChange,
    handleSendOtp,
  };
};

export default useLoginViewModel;

/**
 * DigitGold - KYC Verification ViewModel
 * Manages 2-Tab Verification:
 * Tab 1: PAN Card Verification (uppercase format, front document upload)
 * Tab 2: Live Selfie / Face Verification (camera viewfinder, face match)
 */

import { useState, useCallback } from 'react';
import { useSafeAppDispatch, useSafeAppSelector } from '../../../app/store';
import { KycDetails, INITIAL_USER_PROFILE } from '../models/profile.model';
import { updateKyc, setProfileCompletion } from '../profile.slice';

export interface UseKycViewModelProps {
  onBack?: () => void;
  onVerificationComplete?: () => void;
}

export type KycTab = 'pan' | 'selfie';

export function useKycViewModel({
  onBack,
  onVerificationComplete,
}: UseKycViewModelProps = {}) {
  const dispatch = useSafeAppDispatch();
  const reduxKyc = useSafeAppSelector((state) => state.profile?.profile?.kyc, null);
  const initial = reduxKyc || INITIAL_USER_PROFILE.kyc;

  // Active Tab: 'pan' | 'selfie'
  const [activeTab, setActiveTab] = useState<KycTab>('pan');

  // Step 1: PAN Card State
  const [panNumber, setPanNumber] = useState(initial.panNumber || 'ABCDE1234F');
  const [panName, setPanName] = useState(initial.panName || 'MUTHU RAMANATHAN');
  const [panDob, setPanDob] = useState(initial.panDob || '15/08/1990');
  const [panUploaded, setPanUploaded] = useState(initial.panUploaded ?? true);
  const [panVerified, setPanVerified] = useState(true);
  const [panError, setPanError] = useState<string | null>(null);

  // Step 2: Selfie / Face Verification State
  const [selfieCaptured, setSelfieCaptured] = useState(initial.selfieUploaded ?? true);
  const [isScanningFace, setIsScanningFace] = useState(false);
  const [livenessPassed, setLivenessPassed] = useState(true);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Handle PAN input formatting (Uppercase, 10 chars)
  const handlePanChange = useCallback((text: string) => {
    const formatted = text.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10);
    setPanNumber(formatted);
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (formatted.length === 10 && !panRegex.test(formatted)) {
      setPanError('Invalid PAN format (e.g. ABCDE1234F)');
      setPanVerified(false);
    } else {
      setPanError(null);
      if (formatted.length === 10) setPanVerified(true);
    }
  }, []);

  const handleUploadPan = useCallback(() => {
    setPanUploaded(true);
    setPanVerified(true);
  }, []);

  // Proceed from PAN tab to Selfie tab
  const handleProceedToSelfie = useCallback(() => {
    if (!panNumber.trim() || panNumber.length < 10) {
      setPanError('Please enter a valid 10-digit PAN number');
      return;
    }
    setPanError(null);
    setPanVerified(true);
    setActiveTab('selfie');
  }, [panNumber]);

  // Handle Live Selfie Capture
  const handleCaptureSelfie = useCallback(() => {
    setIsScanningFace(true);
    setTimeout(() => {
      setIsScanningFace(false);
      setSelfieCaptured(true);
      setLivenessPassed(true);
    }, 1200);
  }, []);

  const handleRetakeSelfie = useCallback(() => {
    setSelfieCaptured(false);
    setLivenessPassed(false);
  }, []);

  // Submit Final KYC Verification
  const handleSubmitVerification = useCallback(() => {
    if (!panNumber.trim() || panNumber.length < 10) {
      setActiveTab('pan');
      setPanError('Please enter a valid 10-digit PAN number');
      return;
    }

    setIsSubmitting(true);

    const updatedKyc: Partial<KycDetails> = {
      status: 'Verified',
      panNumber,
      panName,
      panDob,
      panUploaded: true,
      selfieUploaded: true,
      verifiedDate: '27 Nov 2026',
    };

    if (dispatch) {
      dispatch(updateKyc(updatedKyc));
      dispatch(setProfileCompletion(100));
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setVerificationSuccess(true);
      setSuccessMessage('KYC Verification Completed! Your account is 100% verified.');
      setTimeout(() => {
        setVerificationSuccess(false);
        onVerificationComplete?.();
      }, 1500);
    }, 700);
  }, [
    panNumber,
    panName,
    panDob,
    dispatch,
    onVerificationComplete,
  ]);

  return {
    activeTab,
    setActiveTab,
    panNumber,
    panName,
    setPanName,
    panDob,
    setPanDob,
    panUploaded,
    panVerified,
    panError,
    handlePanChange,
    handleUploadPan,
    handleProceedToSelfie,
    selfieCaptured,
    isScanningFace,
    livenessPassed,
    handleCaptureSelfie,
    handleRetakeSelfie,
    isSubmitting,
    verificationSuccess,
    successMessage,
    handleSubmitVerification,
  };
}

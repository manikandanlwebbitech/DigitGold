/**
 * DigitGold - Profile Redux Toolkit Slice
 * Manages profile information, delivery address, nominee, and KYC verification states
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  ProfileData,
  INITIAL_USER_PROFILE,
  AddressDetails,
  NomineeDetails,
  KycDetails,
} from './models/profile.model';

export interface ProfileState {
  profile: ProfileData;
  isLoading: boolean;
  saveSuccess: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  profile: INITIAL_USER_PROFILE,
  isLoading: false,
  saveSuccess: false,
  error: null,
};

export const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    updateProfile: (state, action: PayloadAction<Partial<ProfileData>>) => {
      const updated = { ...state.profile, ...action.payload };
      if (action.payload.name) {
        const parts = action.payload.name.trim().split(' ');
        updated.initials = parts.length > 1
          ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
          : (parts[0].slice(0, 2)).toUpperCase();
      }
      state.profile = updated;
      state.saveSuccess = true;
    },
    updateAddress: (state, action: PayloadAction<AddressDetails>) => {
      state.profile.address = action.payload;
      state.saveSuccess = true;
    },
    updateNominee: (state, action: PayloadAction<NomineeDetails>) => {
      state.profile.nominee = action.payload;
      state.saveSuccess = true;
    },
    updateKyc: (state, action: PayloadAction<Partial<KycDetails>>) => {
      state.profile.kyc = { ...state.profile.kyc, ...action.payload };
      if (
        state.profile.kyc.panUploaded &&
        state.profile.kyc.aadhaarVerified &&
        state.profile.kyc.selfieUploaded
      ) {
        state.profile.kyc.status = 'Verified';
        state.profile.profileCompletion = 100;
      }
      state.saveSuccess = true;
    },
    setProfileCompletion: (state, action: PayloadAction<number>) => {
      state.profile.profileCompletion = action.payload;
    },
    clearSaveStatus: (state) => {
      state.saveSuccess = false;
      state.error = null;
    },
    resetProfile: (state) => {
      state.profile = INITIAL_USER_PROFILE;
      state.saveSuccess = false;
      state.error = null;
    },
  },
});

export const {
  updateProfile,
  updateAddress,
  updateNominee,
  updateKyc,
  setProfileCompletion,
  clearSaveStatus,
  resetProfile,
} = profileSlice.actions;

export const profileReducer = profileSlice.reducer;
export default profileReducer;

/**
 * DigitGold - Edit Profile ViewModel
 * Clean, single-page state management for: Name, Email, Mobile, Address
 */

import { useState, useCallback } from 'react';
import { useSafeAppDispatch, useSafeAppSelector } from '../../../app/store';
import {
  ProfileData,
  INITIAL_USER_PROFILE,
  AddressDetails,
} from '../models/profile.model';
import {
  updateProfile,
  updateAddress,
  setProfileCompletion,
} from '../profile.slice';

export interface UseEditProfileViewModelProps {
  onBack?: () => void;
  onSaveSuccess?: () => void;
}

export function useEditProfileViewModel({
  onBack,
  onSaveSuccess,
}: UseEditProfileViewModelProps = {}) {
  const dispatch = useSafeAppDispatch();
  const reduxProfile = useSafeAppSelector((state) => state.profile?.profile, null);
  const initial = reduxProfile || INITIAL_USER_PROFILE;

  // Single page inputs: Name, Email, Mobile, Address
  const [name, setName] = useState(initial.name || 'Muthu Ramanathan');
  const [email, setEmail] = useState(initial.email || 'muthu.ramanathan@example.com');
  const [phone, setPhone] = useState(initial.phone || '+91 98765 43210');

  // Combined clean address string
  const defaultAddressStr = initial.address
    ? [
        initial.address.doorNo,
        initial.address.street,
        initial.address.area,
        initial.address.city,
        initial.address.state,
        initial.address.pincode,
      ]
        .filter(Boolean)
        .join(', ')
    : '42/A, Gandhipuram 3rd Street, Crosscut Road, Coimbatore, Tamil Nadu - 641012';

  const [address, setAddress] = useState(defaultAddressStr);
  const [avatarUri, setAvatarUri] = useState<string | null>(initial.avatarUri);

  // Status
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validate = useCallback(() => {
    const errors: Record<string, string> = {};
    if (!name.trim()) errors.name = 'Full name is required';
    if (!email.trim() || !email.includes('@')) errors.email = 'Valid email is required';
    if (!phone.trim()) errors.phone = 'Mobile number is required';
    if (!address.trim()) errors.address = 'Address is required';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [name, email, phone, address]);

  const handlePickAvatar = useCallback(() => {
    const sampleAvatars = [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop',
      null,
    ];
    setAvatarUri((prev) => (prev === null ? sampleAvatars[0] : null));
  }, []);

  const handleSave = useCallback(() => {
    if (!validate()) return;

    setIsSaving(true);

    const updatedAddress: AddressDetails = {
      doorNo: address.split(',')[0]?.trim() || initial.address.doorNo,
      street: address.split(',')[1]?.trim() || initial.address.street,
      area: address.split(',')[2]?.trim() || initial.address.area,
      city: address.split(',')[3]?.trim() || initial.address.city,
      state: initial.address.state,
      pincode: initial.address.pincode,
    };

    if (dispatch) {
      dispatch(
        updateProfile({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          avatarUri,
        })
      );
      dispatch(updateAddress(updatedAddress));
      dispatch(setProfileCompletion(100));
    }

    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccessMessage('Profile saved successfully!');
      setTimeout(() => {
        setSaveSuccessMessage(null);
        onSaveSuccess?.();
      }, 1000);
    }, 350);
  }, [
    validate,
    name,
    email,
    phone,
    address,
    avatarUri,
    initial.address,
    dispatch,
    onSaveSuccess,
  ]);

  return {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    address,
    setAddress,
    avatarUri,
    isSaving,
    saveSuccessMessage,
    validationErrors,
    handlePickAvatar,
    handleSave,
  };
}

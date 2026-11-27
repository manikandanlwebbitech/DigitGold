/**
 * DigitGold - Profile Feature Models (MVVM - Model Layer)
 * Data contracts, entities and defaults for User Profile, Edit Profile & KYC Verification
 */

export interface AddressDetails {
  doorNo: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
}

export interface NomineeDetails {
  name: string;
  relationship: 'Spouse' | 'Parent' | 'Child' | 'Sibling' | 'Other' | string;
  phone: string;
  bankAccountLinked?: boolean;
  dob: string;
}

export type KycStatus = 'Verified' | 'Pending' | 'In Review' | 'Not Started';

export interface KycDetails {
  status: KycStatus;
  panNumber: string;
  panName: string;
  panDob: string;
  panUploaded: boolean;
  panPhotoUri?: string | null;
  aadhaarNumber: string;
  aadhaarVerified: boolean;
  aadhaarFrontUploaded: boolean;
  aadhaarBackUploaded: boolean;
  selfieUploaded: boolean;
  selfieUri?: string | null;
  verifiedDate?: string;
}

export interface ProfileData {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone: string;
  bankAccountLinked?: boolean;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  avatarUri: string | null;
  membershipTier: string;
  activePlans: number;
  accumulatedGrams: number;
  vaultInsured: boolean;
  profileCompletion: number;
  address: AddressDetails;
  nominee: NomineeDetails;
  kyc: KycDetails;
}

export const INITIAL_USER_PROFILE: ProfileData = {
  id: 'usr-92841',
  name: 'Muthu Ramanathan',
  initials: 'MR',
  email: 'muthu.ramanathan@example.com',
  phone: '+91 98765 43210',
  bankAccountLinked: false,
  dob: '15/08/1990',
  gender: 'Male',
  avatarUri: null,
  membershipTier: 'Gold Club Member',
  activePlans: 2,
  accumulatedGrams: 24.50,
  vaultInsured: true,
  profileCompletion: 80,
  address: {
    doorNo: '42/A, Sri Krishna Illam',
    street: 'Gandhipuram 3rd Street',
    area: 'Crosscut Road Extension',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    pincode: '641012',
  },
  nominee: {
    name: 'Kavitha Ramanathan',
    relationship: 'Spouse',
    phone: '+91 98765 12345',
    dob: '22/11/1992',
  },
  kyc: {
    status: 'Verified',
    panNumber: 'ABCDE1234F',
    panName: 'MUTHU RAMANATHAN',
    panDob: '15/08/1990',
    panUploaded: true,
    panPhotoUri: null,
    aadhaarNumber: '5482 9182 3401',
    aadhaarVerified: true,
    aadhaarFrontUploaded: true,
    aadhaarBackUploaded: true,
    selfieUploaded: true,
    selfieUri: null,
    verifiedDate: '12 Nov 2026',
  },
};

import { combineReducers } from '@reduxjs/toolkit';
import { authReducer } from '../../features/auth/store/authSlice';
import { plansReducer } from '../../features/schemes/plans.slice';
import { profileReducer } from '../../features/profile/profile.slice';

export const rootReducer = combineReducers({
  auth: authReducer,
  schemes: plansReducer,
  profile: profileReducer,
});

export default rootReducer;

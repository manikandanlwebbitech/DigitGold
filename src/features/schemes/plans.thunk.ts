import { createAsyncThunk } from '@reduxjs/toolkit';
import type { ApiError } from '../../core/api/apiError';
import { mapSchemeTypesToPlans } from './models/schemes.model';
import { schemesApi } from './services/schemesApi';
import type { GoldSavingsPlan } from './models/schemes.model';

export const fetchPlansThunk = createAsyncThunk<
  GoldSavingsPlan[],
  void,
  { rejectValue: string }
>('schemes/fetchPlans', async (_, { rejectWithValue }) => {
  try {
    const response = await schemesApi.getSchemeTypes();
    if (!response || !Array.isArray(response.data)) {
      return rejectWithValue('The server returned an invalid plans response.');
    }
    return mapSchemeTypesToPlans(response.data);
  } catch (error) {
    const apiError = error as ApiError;
    return rejectWithValue(apiError.message || 'Unable to fetch scheme types from server.');
  }
});

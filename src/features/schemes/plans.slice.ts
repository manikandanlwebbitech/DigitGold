import { createSlice } from '@reduxjs/toolkit';
import { SAVINGS_SCHEMES_LIST } from './models/schemes.model';
import { fetchPlansThunk } from './plans.thunk';
import type { GoldSavingsPlan } from './models/schemes.model';

export interface PlansState {
  items: GoldSavingsPlan[];
  loading: boolean;
  error: string | null;
}

const initialState: PlansState = {
  items: SAVINGS_SCHEMES_LIST,
  loading: false,
  error: null,
};

const plansSlice = createSlice({
  name: 'schemes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlansThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlansThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload as any;
      })
      .addCase(fetchPlansThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Unable to load plans.';
      });
  },
});

export const plansReducer = plansSlice.reducer;
export default plansReducer;

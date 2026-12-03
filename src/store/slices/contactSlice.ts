import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiGet } from '../../lib/api';


export interface ContactPageData {
  title: string;
  description: string;
  success_message: string;
  is_published: boolean;
}

interface ContactState {
  data: ContactPageData | null;
  loading: boolean;
  error: string | null;
}

const initialState: ContactState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchContact = createAsyncThunk<
  ContactPageData,
  void,
  { rejectValue: string }
>(
  'contact/fetchContact',
  async (_, { rejectWithValue, signal }) => {
    try {
      return await apiGet<ContactPageData>('/contact/', signal);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : 'Failed to fetch Contact data'
      );
    }
  }
);

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContact.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchContact.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.is_published
          ? action.payload
          : null;
      })
      .addCase(fetchContact.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? 'Failed to fetch Contact data';
      });
  },
});

export default contactSlice.reducer;
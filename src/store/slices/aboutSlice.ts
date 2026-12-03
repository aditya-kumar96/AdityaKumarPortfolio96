import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiGet } from '../../lib/api';


export interface AboutPageData {
  story: string[];
  focus_areas: {
    title: string;
    description: string;
  }[];
  stack_categories: {
    category: string;
    items: string[];
  }[];
  work_principles: {
    title: string;
    description: string;
  }[];
  code_example_filename: string;
  code_example_content: string;
  cta_title: string;
  cta_description: string;
  is_published: boolean;
}

interface AboutState {
  data: AboutPageData | null;
  loading: boolean;
  error: string | null;
}

const initialState: AboutState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchAbout = createAsyncThunk<
  AboutPageData,
  void,
  { rejectValue: string }
>('about/fetchAbout', async (_, { rejectWithValue, signal }) => {
  try {
    return await apiGet<AboutPageData>('/about/', signal);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Failed to fetch About data',
    );
  }
});

const aboutSlice = createSlice({
  name: 'about',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAbout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAbout.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.is_published ? action.payload : null;
      })
      .addCase(fetchAbout.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? action.error.message ?? 'Failed to fetch About data';
      });
  },
});

export default aboutSlice.reducer;
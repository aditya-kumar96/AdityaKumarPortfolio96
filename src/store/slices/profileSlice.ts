import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PortfolioProfile } from "../../types/portfolio";
import { apiGet } from "../../lib/api";

interface ProfileState {
    data: PortfolioProfile | null
    loading: boolean
    error: string | null
}

const initialState: ProfileState = {
    data: null,
    loading: false,
    error: null
}

export const fetchProfile = createAsyncThunk<PortfolioProfile, void, { rejectValue: string }>(
    'profile/fetchProfile',
    async (_, { rejectWithValue, signal }) => {
        try {
            return await apiGet<PortfolioProfile>('/profile/', signal)
        } catch (error) {
            if (signal.aborted) {
                throw error
            }
            return rejectWithValue(error instanceof Error ? error.message : "Failed to load Profile")
        }
    }
)

const ProfileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProfile.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchProfile.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
            })
            .addCase(fetchProfile.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload ?? action.error.message ?? "Something went wrong!"
            })
    }
})

export default ProfileSlice.reducer;
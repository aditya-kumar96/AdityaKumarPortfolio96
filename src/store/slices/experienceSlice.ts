
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PortfolioExperience } from "../../types/portfolio";
import { apiGet } from "../../lib/api";

interface ExperienceState {
    data: PortfolioExperience[];
    loading: boolean;
    error: string | null;
}

const initialState: ExperienceState = {
    data: [],
    loading: false,
    error: null,
};

export const fetchExperiences = createAsyncThunk<
    PortfolioExperience[],
    void,
    { rejectValue: string }
>(
    "experience/fetchExperiences",
    async (_, { rejectWithValue, signal }) => {
        try {
            return await apiGet<PortfolioExperience[]>(
                "/experiences/",
                signal
            );
        } catch (error) {
            if (signal.aborted) {
                throw error;
            }

            return rejectWithValue(
                error instanceof Error
                    ? error.message
                    : "Failed to load experiences"
            );
        }
    }
);

const experienceSlice = createSlice({
    name: "experience",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchExperiences.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchExperiences.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchExperiences.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.payload ??
                    action.error.message ??
                    "Something went wrong!";
            });
    },
});

export default experienceSlice.reducer;

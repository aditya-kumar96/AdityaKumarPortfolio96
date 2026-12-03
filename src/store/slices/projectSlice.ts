
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PortfolioProject } from "../../types/portfolio";
import { apiGet } from "../../lib/api";

interface ProjectsState {
    data: PortfolioProject[]
    loading: boolean
    error: string | null
}

const initialState: ProjectsState = {
    data: [],
    loading: false,
    error: null
}

export const fetchProjects = createAsyncThunk<
    PortfolioProject[],
    void,
    { rejectValue: string }
>(
    'projects/fetchProjects',
    async (_, { rejectWithValue, signal }) => {
        try {
            return await apiGet<PortfolioProject[]>(
                '/projects/?skip=0&limit=100',
                signal
            )
        } catch (error) {
            if (signal.aborted) {
                throw error
            }

            return rejectWithValue(
                error instanceof Error
                    ? error.message
                    : "Failed to load projects"
            )
        }
    }
)

const projectsSlice = createSlice({
    name: 'projects',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProjects.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchProjects.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
            })
            .addCase(fetchProjects.rejected, (state, action) => {
                state.loading = false
                state.error =
                    action.payload ??
                    action.error.message ??
                    "Something went wrong!"
            })
    }
})

export default projectsSlice.reducer

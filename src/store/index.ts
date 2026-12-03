import { configureStore } from "@reduxjs/toolkit";
import ProfileReducer from './slices/profileSlice'
import ProjectReducer from './slices/projectSlice'
import ExperienceReducer from "./slices/experienceSlice";
import aboutReducer from './slices/aboutSlice';
import contactReducer from './slices/contactSlice';

export const store = configureStore({
    reducer: {
        profile: ProfileReducer,
        projects: ProjectReducer,
        experience: ExperienceReducer,
        about: aboutReducer,
        contact: contactReducer,
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

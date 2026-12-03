import { useEffect, useState } from "react";
import type { PortfolioProfile } from "../types/portfolio";
import { apiGet } from "../lib/api";

interface ProfileState {
    profile: PortfolioProfile | null
    loading: boolean
    error: string | null
}

export function usePortfolioProfile() {
    const [state, setState] = useState<ProfileState>({
        profile: null,
        loading: true,
        error: null
    })
    useEffect(() => {
        const controller = new AbortController()
        async function fetchProfile() {
            try {
                const profile = await apiGet<PortfolioProfile>('/profile/', controller.signal)
                setState({
                    profile,
                    loading: false,
                    error: null
                })
            } catch (error) {
                if (controller.signal.aborted) return
                setState({
                    profile: null,
                    loading: false,
                    error: error instanceof Error ? error.message : "Failed to load profile"
                })
            }
        }
        fetchProfile()
        return (() => {
            controller.abort()
        })
    })
    return state
}
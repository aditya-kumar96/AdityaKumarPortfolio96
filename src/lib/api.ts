const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1').replace(/\/$/, '')

export async function apiGet<T>(
    endpoint: string,
    signal?: AbortSignal
): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'GET',
        headers: {
            Accept: 'application/json'
        },
        signal
    })

    if (!response.ok) {
        throw new Error(
            `API request failed: ${response.status} ${response.statusText}`,
        )
    }
    return response.json() as Promise<T>
}
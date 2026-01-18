import queryKeys from '@/configs/query-keys'
import { GetMeResponse } from '@/lib/@types'
import { storage } from '@/lib/storage'
import { getMe } from '@/services'
import { useAuthStore, useUserStore } from '@/store'
import { useQuery } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { useEffect } from 'react'

/**
 * Hook to fetch current user profile.
 * 
 * ZOMBIE SESSION FIX: If the backend returns 401 (stale/invalid token),
 * this hook automatically clears the auth state to prevent the "zombie session"
 * where localStorage says logged in but the token is actually invalid.
 * 
 * This ensures guest browsing works correctly — users can browse without
 * being blocked by stale auth state.
 */
export const useGetMe = (enabled: boolean) => {
	const { setIsLoggedIn } = useAuthStore()
	const { setUser } = useUserStore()

	const query = useQuery<GetMeResponse>({
		queryKey: queryKeys.me,
		queryFn: getMe,
		refetchOnMount: true,
		refetchOnWindowFocus: false,
		enabled,
		retry: (failureCount, error: unknown) => {
			// Don't retry on 401 — token is definitively invalid
			const axiosErr = error as AxiosError
			if (axiosErr?.response?.status === 401) return false
			// Retry other errors up to 1 time
			return failureCount < 1
		},
	})

	// Clear auth state on 401 — this kills the zombie session
	useEffect(() => {
		if (query.error) {
			const axiosErr = query.error as AxiosError
			if (axiosErr?.response?.status === 401) {
				console.warn('[useGetMe] 401 received — clearing stale auth state')
				storage.clearAuth()
				setIsLoggedIn(false)
				setUser(null)
			}
		}
	}, [query.error, setIsLoggedIn, setUser])

	return query
}

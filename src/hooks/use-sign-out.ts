import routes from '@/configs/routes'
import { storage } from '@/lib/storage'
import { signOut } from '@/services'
import { useAuthStore, useUserStore } from '@/store'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'

/**
 * P0 Security Fix #12: Improved logout that:
 * 1. Always clears local state (even if backend call fails)
 * 2. Clears React Query cache
 * 3. Redirects to login page
 */
export const useSignOut = () => {
	const { setIsLoggedIn } = useAuthStore()
	const { setUser } = useUserStore()
	const queryClient = useQueryClient()

	/**
	 * Clear all local authentication state.
	 * This should ALWAYS run, regardless of backend success/failure.
	 */
	const clearLocalState = () => {
		// Clear localStorage using storage abstraction
		storage.removeAccessToken()
		
		// Clear Zustand stores
		setIsLoggedIn(false)
		setUser(null)
		
		// Clear React Query cache to prevent stale authenticated data
		queryClient.clear()
	}

	return useMutation({
		mutationFn: signOut,
		onSuccess: () => {
			clearLocalState()
			toast.success('Logged out successfully', {
				position: 'bottom-right',
			})
			// Redirect to login page
			window.location.href = routes.logIn
		},
		onError: error => {
			// P0 Security Fix: ALWAYS clear state even if backend fails
			// This prevents the "logout failed silently" vulnerability
			clearLocalState()
			
			// Silent failure is acceptable here - user is logged out locally
			// Log for debugging in development only
			if (process.env.NODE_ENV === 'development') {
				console.warn('Backend logout failed, but local state cleared:', error)
			}
			toast.info('Session ended', {
				position: 'bottom-right',
			})
			
			// Still redirect to login page
			window.location.href = routes.logIn
		},
	})
}

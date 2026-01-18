'use client'
import { useAuthStore, useUserStore } from '@/store'
import { useEffect } from 'react'
import { storage } from '@/lib/storage'

/**
 * AuthSyncGuard - Defense against Zombie Sessions
 * 
 * Problem 1: Zustand persists `isLoggedIn: true` in localStorage, but the access token
 * may be removed or corrupted independently. This creates a "zombie session" where
 * the app thinks the user is logged in but there's no valid token.
 * 
 * Problem 2: Multiple apps on localhost:3000 can pollute each other's localStorage
 * if they use the same storage key names (e.g., 'auth-storage' collision with ChefKix).
 * 
 * Solution:
 * 1. On hydration, verify isLoggedIn matches token presence
 * 2. Clean up old polluted storage keys from other apps
 * 
 * This runs ONCE on app load (after Zustand hydration) and ensures
 * auth state consistency before any API calls are made.
 */
export const AuthSyncGuard = ({ children }: { children: React.ReactNode }) => {
	const { isLoggedIn, hasHydrated, setIsLoggedIn } = useAuthStore()
	const { setUser } = useUserStore()

	useEffect(() => {
		// Wait for Zustand to hydrate from localStorage
		if (!hasHydrated) return

		// Clean up old storage keys that may be polluted by other apps (e.g., ChefKix)
		// These old keys were used before we namespaced with 'bookverse-' prefix
		const oldKeys = ['auth-storage', 'user-storage', 'app-storage']
		oldKeys.forEach(key => {
			if (localStorage.getItem(key)) {
				if (process.env.NODE_ENV === 'development') {
					console.warn(`[AuthSyncGuard] Removing polluted old key: ${key}`)
				}
				localStorage.removeItem(key)
			}
		})

		// If we think we're logged in, verify there's actually a token
		if (isLoggedIn) {
			const token = storage.getAccessToken()
			if (!token) {
				if (process.env.NODE_ENV === 'development') {
					console.warn('[AuthSyncGuard] isLoggedIn=true but no token found — clearing zombie state')
				}
				setIsLoggedIn(false)
				setUser(null)
			}
		}
	}, [hasHydrated, isLoggedIn, setIsLoggedIn, setUser])

	return <>{children}</>
}

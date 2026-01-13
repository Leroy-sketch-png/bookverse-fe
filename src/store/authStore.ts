import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
	isLoggedIn: boolean
	setIsLoggedIn: (isLoggedIn: boolean) => void
	hasHydrated: boolean
	setHasHydrated: (state: boolean) => void
}

export const useAuthStore = create<AuthState>()(
	persist(
		set => ({
			isLoggedIn: false,
			setIsLoggedIn: isLoggedIn => set({ isLoggedIn }),
			hasHydrated: false,
			setHasHydrated: state => set({ hasHydrated: state }),
		}),
		{
			// IMPORTANT: Use unique key to avoid collision with other apps on localhost:3000
			// Previous key 'auth-storage' collided with ChefKix app
			name: 'bookverse-auth-storage',
			onRehydrateStorage: () => state => {
				state?.setHasHydrated(true)
			},
		},
	),
)

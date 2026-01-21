import { User } from '@/lib/@types'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UserState {
	user: User | null
	setUser: (user: User | null) => void
	hasHydrated: boolean
	setHasHydrated: (state: boolean) => void
}

export const useUserStore = create<UserState>()(
	persist(
		set => ({
			user: null,
			setUser: user => set({ user }),
			hasHydrated: false,
			setHasHydrated: state => set({ hasHydrated: state }),
		}),
		{
			// IMPORTANT: Use unique key to avoid collision with other apps on localhost:3000
			name: 'bookverse-user-storage',
			onRehydrateStorage: () => state => {
				state?.setHasHydrated(true)
			},
		},
	),
)

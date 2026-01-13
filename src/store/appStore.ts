import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
	emailOtpVerified: string | null
	setEmailOtpVerified: (emailOtpVerified: string | null) => void
	clearEmailOtpVerified: () => void
	hasHydrated: boolean
	setHasHydrated: (state: boolean) => void
}

/**
 * Journey 3 Fix #1: OTP session state now persisted in localStorage.
 * Before: Page refresh = "Session Expired" = user forced to restart signup.
 * After: OTP verification state survives refresh for reasonable duration.
 */
export const useAppStore = create<AppState>()(
	persist(
		set => ({
			emailOtpVerified: null,
			setEmailOtpVerified: emailOtpVerified => set({ emailOtpVerified }),
			clearEmailOtpVerified: () => set({ emailOtpVerified: null }),
			hasHydrated: false,
			setHasHydrated: state => set({ hasHydrated: state }),
		}),
		{
			// IMPORTANT: Use unique key to avoid collision with other apps on localhost:3000
			name: 'bookverse-app-storage',
			onRehydrateStorage: () => state => {
				state?.setHasHydrated(true)
			},
		},
	),
)

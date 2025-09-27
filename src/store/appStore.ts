import { create } from 'zustand'

interface AppState {
	isLoggedIn: boolean
	setIsLoggedIn: (isLoggedIn: boolean) => void
	emailOtpVerified: string | null
	setEmailOtpVerified: (emailOtpVerified: string) => void
}

export const useAppStore = create<AppState>()(set => ({
	isLoggedIn: false,
	setIsLoggedIn: isLoggedIn => set({ isLoggedIn }),
	emailOtpVerified: null,
	setEmailOtpVerified: emailOtpVerified => set({ emailOtpVerified }),
}))

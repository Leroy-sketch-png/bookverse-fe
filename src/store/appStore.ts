import { create } from 'zustand'

interface AppState {
	emailOtpVerified: string | null
	setEmailOtpVerified: (emailOtpVerified: string) => void
}

export const useAppStore = create<AppState>()(set => ({
	emailOtpVerified: null,
	setEmailOtpVerified: emailOtpVerified => set({ emailOtpVerified }),
}))

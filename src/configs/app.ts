export const app = {
	AXIOS_TIMEOUT: 5000,
	IV_LENGTH: 16,
	SECRET_KEY: process.env.NEXT_PUBLIC_SECRET_KEY || '',
	COOLDOWN_SECONDS: 120,
	STORAGE_KEY: 'resendOtpTime',
}

export default app

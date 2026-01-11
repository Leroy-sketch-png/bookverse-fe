/**
 * Application configuration constants.
 * 
 * P0 Security Fix #1: Removed NEXT_PUBLIC_SECRET_KEY and IV_LENGTH.
 * These were used for client-side "encryption" that was actually insecure
 * because the key was exposed in client JavaScript.
 */
export const app = {
	AXIOS_TIMEOUT: 5000,
	COOLDOWN_SECONDS: 120,
	STORAGE_KEY: 'resendOtpTime',
}

export default app

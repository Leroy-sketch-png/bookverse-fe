/**
 * Application configuration constants.
 * 
 * P0 Security Fix #1: Removed NEXT_PUBLIC_SECRET_KEY and IV_LENGTH.
 * These were used for client-side "encryption" that was actually insecure
 * because the key was exposed in client JavaScript.
 */
export const app = {
	/** Default API timeout for normal endpoints (5 seconds) */
	AXIOS_TIMEOUT: 5000,
	
	/** Extended timeout for checkout completion (30 seconds)
	 * Checkout takes longer due to:
	 * - Stripe payment intent creation
	 * - SMS notification (synchronous)
	 * - Email notification (synchronous)
	 */
	AXIOS_CHECKOUT_TIMEOUT: 30000,
	
	/** Extended timeout for AI endpoints that hit external LLM providers (45 seconds) 
	 * AI calls can take 10-30+ seconds due to:
	 * - Provider rate limiting and fallback rotation
	 * - LLM inference time
	 * - Network latency to external APIs
	 */
	AXIOS_AI_TIMEOUT: 45000,
	
	COOLDOWN_SECONDS: 120,
	STORAGE_KEY: 'resendOtpTime',
}

export default app

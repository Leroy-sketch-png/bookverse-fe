/**
 * AccountType enum aligned with Vision 2.0 (vision/VISION_DIFF.md §1.5)
 * Not a role — stored on UserProfile to indicate seller tier
 * 
 * CRITICAL: Backend uses "SELLER" but frontend historically used "CASUAL_SELLER"
 * Both values must be accepted for backwards compatibility
 */
export enum AccountTypeEnum {
	BUYER = 'BUYER',              // Default, can only buy
	SELLER = 'SELLER',            // Backend value for casual sellers
	CASUAL_SELLER = 'CASUAL_SELLER', // Legacy frontend value (< 50 listings)
	PRO_SELLER = 'PRO_SELLER',    // Verified, pays subscription, has analytics
}

/**
 * Helper to check if user is any type of seller (casual or pro)
 * Handles backend/frontend enum mismatch gracefully
 */
export const isSeller = (accountType?: string | null): boolean => {
	if (!accountType) return false
	return ['SELLER', 'CASUAL_SELLER', 'PRO_SELLER'].includes(accountType)
}

/**
 * Helper to check if user is a casual (non-pro) seller
 */
export const isCasualSeller = (accountType?: string | null): boolean => {
	if (!accountType) return false
	return ['SELLER', 'CASUAL_SELLER'].includes(accountType)
}

/**
 * Helper to check if user is a pro seller
 */
export const isProSeller = (accountType?: string | null): boolean => {
	return accountType === 'PRO_SELLER'
}

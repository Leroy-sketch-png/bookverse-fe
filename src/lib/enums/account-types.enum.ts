/**
 * AccountType enum aligned with Vision 2.0 (vision/VISION_DIFF.md §1.5)
 * Not a role — stored on UserProfile to indicate seller tier
 */
export enum AccountTypeEnum {
	BUYER = 'BUYER',              // Default, can only buy
	CASUAL_SELLER = 'CASUAL_SELLER', // < 50 listings
	PRO_SELLER = 'PRO_SELLER',    // Verified, pays subscription, has analytics
}

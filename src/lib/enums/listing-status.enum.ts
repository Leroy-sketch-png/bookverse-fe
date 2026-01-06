/**
 * Listing status enum aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 * UPPERCASE format to match backend Java enums
 */
export enum ListingStatusEnum {
	DRAFT = 'DRAFT',       // Not yet published
	ACTIVE = 'ACTIVE',     // Available for sale
	SOLD_OUT = 'SOLD_OUT', // No stock (auto-set when quantity = 0)
	DELETED = 'DELETED',   // Soft deleted by seller
}

export type ListingStatus = `${ListingStatusEnum}`

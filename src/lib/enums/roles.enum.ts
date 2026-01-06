/**
 * Role enum aligned with Vision 2.0 (vision/VISION_DIFF.md §1.5)
 * 4 roles: USER, SELLER, MODERATOR, ADMIN
 */
export enum RoleEnum {
	USER = 'USER',        // Default role, can browse and buy
	SELLER = 'SELLER',    // Can list items for sale
	MODERATOR = 'MODERATOR', // Can review flagged content
	ADMIN = 'ADMIN',      // Full platform access
}

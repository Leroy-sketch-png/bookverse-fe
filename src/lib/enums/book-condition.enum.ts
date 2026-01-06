/**
 * Book condition enum aligned with Vision 2.0 (vision/VISION_DIFF.md §3.2)
 * UPPERCASE format to match backend Java enums
 * 5 levels matching industry standards
 */
export enum BookConditionEnum {
	NEW = 'NEW',           // Factory sealed, never opened
	LIKE_NEW = 'LIKE_NEW', // Opened but unread, no marks
	VERY_GOOD = 'VERY_GOOD', // Minor wear, no writing/highlighting
	GOOD = 'GOOD',         // Some wear, may have minor marks
	ACCEPTABLE = 'ACCEPTABLE', // Heavy wear but readable, may have highlighting
}

export type BookCondition = `${BookConditionEnum}`

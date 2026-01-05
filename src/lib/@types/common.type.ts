/**
 * Pagination type aligned with vision/AUDIT.md Decision 7
 */
export interface Pagination {
	page: number
	pageSize: number
	totalItems: number
	totalPages: number
	hasNext: boolean
	hasPrev: boolean
}

/**
 * Legacy pagination format (for backward compatibility with some endpoints)
 * @deprecated Use Pagination instead
 */
export interface LegacyPagination {
	total: number
	limit: number
	has_next: boolean
	page: number
}

export interface ApiResponse<T> {
	code: number
	message: string
	result: T
}

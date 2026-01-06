/**
 * Common types aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 */

/**
 * Pagination metadata aligned with Vision 2.0
 */
export interface PaginationMeta {
	page: number
	totalPages: number
	totalItems: number
	limit: number
	hasNext: boolean
	hasPrev: boolean
}

/**
 * Paginated result wrapper
 */
export interface PaginatedResult<T> {
	data: T[]
	meta: PaginationMeta
}

/**
 * @deprecated Use PaginationMeta instead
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
 * @deprecated Legacy pagination format
 */
export interface LegacyPagination {
	total: number
	limit: number
	has_next: boolean
	page: number
}

/**
 * Standard API response wrapper (Vision 2.0)
 */
export interface ApiResponse<T> {
	code: number
	message?: string
	result: T
}

/**
 * Error response format
 */
export interface ApiError {
	code: number
	message: string
	result?: {
		errors?: Array<{
			field: string
			message: string
		}>
	}
}

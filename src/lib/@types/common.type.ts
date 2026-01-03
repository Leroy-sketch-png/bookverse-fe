export interface Pagination {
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

export interface Category {
	id: number
	name: string
	slug?: string // URL-friendly name for navigation
	description: string | null
	tags: string[] | null
	createdAt: string
}

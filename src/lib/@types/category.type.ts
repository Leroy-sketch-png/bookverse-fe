/**
 * Rich hierarchical category with visual elements
 */
export interface Category {
	id: number
	name: string
	slug: string
	description: string | null
	tags: string[] | null
	createdAt: string
	updatedAt?: string
	
	// Hierarchy
	parentId: number | null
	children?: Category[]
	
	// Visual
	emoji: string | null
	color: string | null
	
	// Display
	sortOrder: number
	featured: boolean
	bookCount: number
}

/**
 * Flattened category for simple lists (no children)
 */
export interface CategoryFlat extends Omit<Category, 'children'> {}

/**
 * Category tree node for hierarchical display
 */
export interface CategoryTree extends Category {
	children: CategoryTree[]
	level: number
}

/**
 * Featured category for homepage display
 */
export interface FeaturedCategory {
	id: number
	name: string
	slug: string
	emoji: string
	color: string
	bookCount: number
	description: string | null
}

import { api } from '@/lib/axios'
import { apiEndpoints } from '@/configs/apis'
import { ApiResponse } from '@/lib/@types'
import { Category, FeaturedCategory } from '@/lib/@types'

/**
 * Get flat list of all categories
 */
export const getCategories = async (): Promise<Category[]> => {
	const res = await api.get<ApiResponse<Category[]>>(
		apiEndpoints.category.getCategories,
	)
	return res.data.result
}

/**
 * Get hierarchical category tree with nested children
 */
export const getCategoryTree = async (): Promise<Category[]> => {
	const res = await api.get<ApiResponse<Category[]>>(
		apiEndpoints.category.getTree,
	)
	return res.data.result
}

/**
 * Get featured categories for homepage
 */
export const getFeaturedCategories = async (): Promise<FeaturedCategory[]> => {
	const res = await api.get<ApiResponse<FeaturedCategory[]>>(
		apiEndpoints.category.getFeatured,
	)
	return res.data.result
}

/**
 * Get category by ID
 */
export const getCategoryById = async (id: number): Promise<Category> => {
	const res = await api.get<ApiResponse<Category>>(
		apiEndpoints.category.getById(id),
	)
	return res.data.result
}

/**
 * Get subcategories of a parent category
 */
export const getSubcategories = async (parentId: number): Promise<Category[]> => {
	const res = await api.get<ApiResponse<Category[]>>(
		apiEndpoints.category.getSubcategories(parentId),
	)
	return res.data.result
}

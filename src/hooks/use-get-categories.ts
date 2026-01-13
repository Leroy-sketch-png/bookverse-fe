'use client'

import { useQuery } from '@tanstack/react-query'
import { Category, FeaturedCategory } from '@/lib/@types'
import { getCategories, getCategoryTree, getFeaturedCategories, getCategoryById, getSubcategories } from '@/services/categories'

/**
 * Get flat list of all categories
 */
export const useCategories = () => {
	return useQuery<Category[]>({
		queryKey: ['categories'],
		queryFn: getCategories,
		staleTime: 1000 * 60 * 10, // 10 minutes - categories rarely change
	})
}

/**
 * Get hierarchical category tree
 */
export const useCategoryTree = () => {
	return useQuery<Category[]>({
		queryKey: ['categories', 'tree'],
		queryFn: getCategoryTree,
		staleTime: 1000 * 60 * 10,
	})
}

/**
 * Get featured categories for homepage
 */
export const useFeaturedCategories = () => {
	return useQuery<FeaturedCategory[]>({
		queryKey: ['categories', 'featured'],
		queryFn: getFeaturedCategories,
		staleTime: 1000 * 60 * 10,
	})
}

/**
 * Get single category by ID
 */
export const useCategory = (id: number) => {
	return useQuery<Category>({
		queryKey: ['categories', id],
		queryFn: () => getCategoryById(id),
		enabled: !!id,
	})
}

/**
 * Get subcategories of a parent
 */
export const useSubcategories = (parentId: number) => {
	return useQuery<Category[]>({
		queryKey: ['categories', parentId, 'subcategories'],
		queryFn: () => getSubcategories(parentId),
		enabled: !!parentId,
		staleTime: 1000 * 60 * 10,
	})
}

'use client'

import { useQuery } from '@tanstack/react-query'
import { STALE_TIMES, GC_TIMES } from '@/configs/query-client-config'
import { Category, FeaturedCategory } from '@/lib/@types'
import { getCategories, getCategoryTree, getFeaturedCategories, getCategoryById, getSubcategories } from '@/services/categories'

/**
 * Get flat list of all categories
 */
export const useCategories = () => {
	return useQuery<Category[]>({
		queryKey: ['categories'],
		queryFn: getCategories,
		staleTime: STALE_TIMES.STATIC,
		gcTime: GC_TIMES.STATIC,
	})
}

/**
 * Get hierarchical category tree
 */
export const useCategoryTree = () => {
	return useQuery<Category[]>({
		queryKey: ['categories', 'tree'],
		queryFn: getCategoryTree,
		staleTime: STALE_TIMES.STATIC,
		gcTime: GC_TIMES.STATIC,
	})
}

/**
 * Get featured categories for homepage
 */
export const useFeaturedCategories = () => {
	return useQuery<FeaturedCategory[]>({
		queryKey: ['categories', 'featured'],
		queryFn: getFeaturedCategories,
		staleTime: STALE_TIMES.STATIC,
		gcTime: GC_TIMES.STATIC,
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
		staleTime: STALE_TIMES.STATIC,
		gcTime: GC_TIMES.STATIC,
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
		staleTime: STALE_TIMES.STATIC,
		gcTime: GC_TIMES.STATIC,
	})
}

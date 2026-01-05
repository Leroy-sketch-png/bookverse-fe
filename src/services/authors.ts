import { apiEndpoints } from '@/configs/apis'
import { Author, ApiResponse } from '@/lib/@types'
import { api } from '@/lib/axios'

/**
 * Get all authors
 */
export const getAuthors = async (): Promise<Author[]> => {
	const res = await api.get<ApiResponse<Author[]>>(apiEndpoints.author.list)
	return res.data.result
}

/**
 * Get author by ID
 */
export const getAuthorById = async (id: string): Promise<Author> => {
	const res = await api.get<ApiResponse<Author>>(apiEndpoints.author.get(id))
	return res.data.result
}

/**
 * Search authors by name
 */
export const searchAuthorsByName = async (name: string): Promise<Author[]> => {
	const res = await api.get<ApiResponse<Author[]>>(apiEndpoints.author.byName(name))
	return res.data.result
}

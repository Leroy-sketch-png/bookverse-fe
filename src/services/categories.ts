import { api } from '@/lib/axios'
import { apiEndpoints } from '@/configs/apis'
import { ApiResponse } from '@/lib/@types'
import { Category } from '@/lib/@types'

export const getCategories = async (): Promise<Category[]> => {
	const res = await api.get<ApiResponse<Category[]>>(
		apiEndpoints.category.getCategories,
	)
	return res.data.result
}

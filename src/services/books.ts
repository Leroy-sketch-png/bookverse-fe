import { api } from '@/lib/axios'
import { apiEndpoints } from '@/configs/apis'
import type { Book, BooksResponse, GetBooksParams } from '@/lib/types'

const getBooks = async (params?: GetBooksParams): Promise<BooksResponse> => {
	try {
		const requestParams = {
			page: 0,
			limit: 20,
			...params,
		}

		const { data } = await api.get<BooksResponse>(apiEndpoints.book.getBooks, {
			params: requestParams,
		})
		return data
	} catch (error: any) {
		console.error('Error fetching books:', error)
		throw error
	}
}

const getTrendingBooks = async (): Promise<BooksResponse> => {
	return getBooks({ page: 0, limit: 6 })
}

const getAIPicks = async (): Promise<BooksResponse> => {
	return getBooks({ page: 0, limit: 6 })
}
export default { getBooks, getTrendingBooks, getAIPicks }

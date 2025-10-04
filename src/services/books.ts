import axios from 'axios'

export interface Book {
	id: string
	title: string
	price: number
	coverImage?: string
	author: string
	category?: string
}

export interface Pagination {
	total: number
	limit: number
	has_next: boolean
	page: number
}

export interface BooksResult {
	pagination: Pagination
	data: Book[]
}

export interface BooksResponse {
	code: number
	message: string
	result: BooksResult
}

export interface GetBooksParams {
	q?: string
	author_id?: string
	category_id?: string
	page?: number
	limit?: number
}

class BookService {
	private baseURL = 'https://bookverse-y1vv.onrender.com/api/books'

	async getBooks(params?: GetBooksParams): Promise<BooksResponse> {
		try {
			const requestParams = {
				page: 0,
				limit: 20,
				...params,
			}

			const { data } = await axios.get(this.baseURL, { params: requestParams })
			return data
		} catch (error) {
			console.error('Error fetching books:', error)
			throw error
		}
	}

	async getTrendingBooks(): Promise<BooksResponse> {
		return this.getBooks({
			page: 0,
			limit: 6,
		})
	}

	async getAIPicks(): Promise<BooksResponse> {
		return this.getBooks({
			page: 0,
			limit: 6,
		})
	}
}

export const bookService = new BookService()

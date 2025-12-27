import { Book } from '@/lib/@types/book.type'

export type Collection = {
	id: string
	title: string
	description: string
	books: Book[]
	coverImageUrl: string
	totalBooks: number
}

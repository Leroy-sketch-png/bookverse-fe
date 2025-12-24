import { http, HttpResponse } from 'msw'
import { wrapResponse, delay, notFoundResponse } from '../utils'
import { mockBooks } from '../data/mockData'

const BASE_URL = 'http://localhost:8080/api'

export const bookHandlers = [
    // Get All Books with filters
    http.get(`${BASE_URL}/books`, async ({ request }) => {
        await delay()
        const url = new URL(request.url)
        const q = url.searchParams.get('q')
        const authorId = url.searchParams.get('author_id')
        const categoryId = url.searchParams.get('category_id')
        const page = parseInt(url.searchParams.get('page') || '0')
        const limit = parseInt(url.searchParams.get('limit') || '20')

        let filteredBooks = [...mockBooks]

        // Filter by search query
        if (q) {
            const query = q.toLowerCase()
            filteredBooks = filteredBooks.filter(
                (book: { title: string; description: string; authors: Array<{ name: string }> }) =>
                    book.title.toLowerCase().includes(query) ||
                    book.description.toLowerCase().includes(query) ||
                    book.authors.some((author: { name: string }) => author.name.toLowerCase().includes(query))
            )
        }

        // Filter by author
        if (authorId) {
            filteredBooks = filteredBooks.filter((book: { authors: Array<{ olid: string }> }) =>
                book.authors.some((author: { olid: string }) => author.olid === authorId)
            )
        }

        // Filter by category
        if (categoryId) {
            const catId = parseInt(categoryId)
            filteredBooks = filteredBooks.filter((book: { categories: Array<{ id: number }> }) =>
                book.categories.some((cat: { id: number }) => cat.id === catId)
            )
        }

        // Pagination
        const start = page * limit
        const end = start + limit
        const paginatedBooks = filteredBooks.slice(start, end)

        return HttpResponse.json(
            wrapResponse({
                content: paginatedBooks,
                page,
                size: limit,
                totalElements: filteredBooks.length,
                totalPages: Math.ceil(filteredBooks.length / limit),
            })
        )
    }),

    // Get Book by ID
    http.get(`${BASE_URL}/books/:bookId`, async ({ params }) => {
        await delay()
        const { bookId } = params
        const book = mockBooks.find((b: { id: number }) => b.id === parseInt(bookId as string))

        if (!book) {
            return HttpResponse.json(notFoundResponse('Book not found'), { status: 404 })
        }

        return HttpResponse.json(wrapResponse(book))
    }),

    // Create Book from Open Library ISBN
    http.post(`${BASE_URL}/books/from-open-library`, async ({ request }) => {
        await delay()
        const body = await request.json() as { isbn: string }

        // Mock response - in reality this would fetch from Open Library API
        const newBook = {
            id: mockBooks.length + 1,
            title: 'New Book from ISBN',
            isbn: body.isbn,
            publisher: 'Mock Publisher',
            publicationDate: '2024-01-01',
            pageCount: 300,
            language: 'English',
            description: 'A book created from ISBN lookup',
            coverImageUrl: `https://covers.openlibrary.org/b/isbn/${body.isbn}-L.jpg`,
            authors: [],
            categories: [],
        }

        return HttpResponse.json(wrapResponse(newBook), { status: 201 })
    }),
]

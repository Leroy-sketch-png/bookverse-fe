import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface RecentlyViewedBook {
	id: number
	listingId: number
	title: string
	author: string
	imageUrl: string | null
	price: number
	viewedAt: number // timestamp
}

interface RecentlyViewedState {
	books: RecentlyViewedBook[]
	addBook: (book: Omit<RecentlyViewedBook, 'viewedAt'>) => void
	removeBook: (listingId: number) => void
	clearAll: () => void
}

const MAX_RECENTLY_VIEWED = 12

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
	persist(
		(set, get) => ({
			books: [],

			addBook: (book) => {
				set((state) => {
					// Remove if already exists (will re-add at front)
					const filtered = state.books.filter(
						(b) => b.listingId !== book.listingId
					)

					// Add to front with timestamp
					const newBook: RecentlyViewedBook = {
						...book,
						viewedAt: Date.now(),
					}

					// Keep only last MAX items
					const updatedBooks = [newBook, ...filtered].slice(0, MAX_RECENTLY_VIEWED)

					return { books: updatedBooks }
				})
			},

			removeBook: (listingId) => {
				set((state) => ({
					books: state.books.filter((b) => b.listingId !== listingId),
				}))
			},

			clearAll: () => {
				set({ books: [] })
			},
		}),
		{
			// IMPORTANT: Use unique key to avoid collision with other apps on localhost:3000
			name: 'bookverse-recently-viewed-books',
			storage: createJSONStorage(() => localStorage),
		}
	)
)

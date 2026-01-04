import { Book, Collection } from '@/lib/@types'
import { mockCollections } from '@/mocks/data/mockData'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CollectionState {
	collections: Collection[]
	addCollection: (newCollection: {
		title: string
		description?: string
	}) => void
	removeCollection: (collectionId: string) => void
	clearCollections: () => void
	addBookToCollection: (collectionId: string, book: Book) => void
	removeBookFromCollection: (collectionId: string, bookId: string) => void
	setCollections: (collections: Collection[]) => void
}

export const useCollectionStore = create<CollectionState>()(
	persist(
		set => ({
			collections: mockCollections,
			addCollection: newCollection =>
				set(state => ({
					collections: [
						...state.collections,
						{
							id: Date.now().toLocaleString(),
							title: newCollection.title,
							description: newCollection.description || '',
							books: [],
							totalBooks: 0,
						},
					],
				})),
			removeCollection: collectionId =>
				set(state => ({
					collections: state.collections.filter(c => c.id !== collectionId),
				})),
			clearCollections: () => set({ collections: [] }),
			addBookToCollection: (collectionId, book) =>
				set(state => ({
					collections: state.collections.map(c =>
						c.id === collectionId ? { ...c, books: [...c.books, book] } : c,
					),
				})),
			removeBookFromCollection: (collectionId, bookId) =>
				set(state => ({
					collections: state.collections.map(c =>
						c.id === collectionId
							? { ...c, books: c.books.filter(b => b.id.toString() !== bookId) }
							: c,
					),
				})),
			setCollections: collections =>
				set({
					collections,
				}),
		}),
		{
			name: 'collection-storage',
		},
	),
)

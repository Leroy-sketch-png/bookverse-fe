'use client'

import BookGrid from '@/app/home/dashboard/discover/collections/[id]/components/BookGrid'
import HeroSection from '@/app/home/dashboard/discover/collections/[id]/components/HeroSection'
import { mockCollections } from '@/mocks/data/mockData'
import { useParams } from 'next/navigation'

const CollectionDetailPage = () => {
	const { id } = useParams<{ id: string }>()
	const collection = mockCollections.find(c => c.id === id)

	if (!collection) {
		return (
			<main className='py-20 text-center'>
				<h1 className='text-xl font-semibold'>Collection not found</h1>
			</main>
		)
	}

	return (
		<main className='space-y-10 md:py-6 py-4'>
			<HeroSection
				title={collection.title}
				description={collection.description}
				books={collection.books}
				bookCount={collection.books.length}
			/>

			<section className='mx-auto max-w-7xl px-4'>
				<h2 className='mb-2 text-2xl font-semibold'>
					Books in the &quot;{collection.title}&quot; collection
				</h2>
				<p className='mb-6 text-sm text-slate-600'>
					Explore the &quot;{collection.title}&quot; collection. This selection
					is perfect for anyone interested in {collection.description}.
				</p>

				<BookGrid books={collection.books} />
			</section>
		</main>
	)
}

export default CollectionDetailPage

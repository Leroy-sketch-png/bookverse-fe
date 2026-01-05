'use client'

import { useMemo, useState } from 'react'

import ListingCard from '@/components/ListingCard'
import { ListingItem } from '@/services/listings'
import Pagination from './Pagination'

type Props = {
	listings: ListingItem[]
	pageSize?: number
}

export default function ListingsGrid({ listings, pageSize = 8 }: Props) {
	const [page, setPage] = useState(1)

	const totalPages = Math.ceil(listings.length / pageSize)

	const paginatedListings = useMemo(() => {
		const start = (page - 1) * pageSize
		return listings.slice(start, start + pageSize)
	}, [listings, page, pageSize])

	if (!listings.length) {
		return (
			<div className='text-center py-16'>
				<p className='text-gray-500'>No books found matching your criteria.</p>
				<p className='text-sm text-gray-400 mt-2'>
					Try adjusting your filters or search terms.
				</p>
			</div>
		)
	}

	return (
		<div className='space-y-8'>
			<div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
				{paginatedListings.map(listing => (
					<ListingCard key={listing.id} listing={listing} />
				))}
			</div>

			{totalPages > 1 && (
				<Pagination page={page} totalPages={totalPages} onChange={setPage} />
			)}
		</div>
	)
}

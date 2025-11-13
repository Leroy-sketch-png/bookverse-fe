'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import routes from '@/configs/routes'
import { Edit, Plus, Search, Trash2, Upload, Tag } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { LoadingButton } from '@/components/ui/loading-button'
import { useGetSellerListings, useDeleteBookListing } from '@/hooks/use-seller'
import type { BookListing } from '@/lib/types'
import Image from 'next/image'
import { useUserStore } from '@/store'

const ProductsTab = () => {
	const user = useUserStore(state => state.user)
	const { data: listingsData, isLoading } = useGetSellerListings()
	const { mutate: deleteListing } = useDeleteBookListing()
	const [searchQuery, setSearchQuery] = useState('')
	const [filterStatus, setFilterStatus] = useState<string>('all')

	const listings = listingsData?.result || []

	const filteredListings = listings.filter(listing => {
		const matchesSearch =
			listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
			listing.author.toLowerCase().includes(searchQuery.toLowerCase())
		const matchesFilter =
			filterStatus === 'all' || listing.status === filterStatus
		return matchesSearch && matchesFilter
	})

	const handleDelete = (id: string, title: string) => {
		if (
			confirm(
				`Are you sure you want to delete "${title}"? This action cannot be undone.`,
			)
		) {
			deleteListing(id)
		}
	}

	const getStatusBadge = (status: BookListing['status']) => {
		const badges = {
			active: 'bg-green-100 text-green-800 border-green-200',
			draft: 'bg-gray-100 text-gray-800 border-gray-200',
			out_of_stock: 'bg-red-100 text-red-800 border-red-200',
		}
		const labels = {
			active: 'Active',
			draft: 'Draft',
			out_of_stock: 'Out of Stock',
		}
		return (
			<span
				className={`px-2 py-1 rounded-full text-xs font-medium border ${badges[status]}`}
			>
				{labels[status]}
			</span>
		)
	}

	if (isLoading) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<LoadingButton text='Loading listings...' />
			</div>
		)
	}

	const isPro = user?.accountType === 'PRO_SELLER'

	return (
		<div className='space-y-6'>
			{/* Header */}
			<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
				<div>
					<h2 className='text-2xl font-bold'>My Listings</h2>
					<p className='text-muted-foreground mt-1'>
						Manage your book inventory
					</p>
				</div>
				<div className='flex flex-col sm:flex-row gap-2 w-full sm:w-auto'>
					{isPro && (
						<>
							<Link href={routes.seller.promotions}>
								<Button variant='outline' className='w-full sm:w-auto'>
									<Tag className='mr-2 h-4 w-4' />
									Promotions
								</Button>
							</Link>
							<Link href={routes.seller.bulkUpload}>
								<Button variant='outline' className='w-full sm:w-auto'>
									<Upload className='mr-2 h-4 w-4' />
									Bulk Upload
								</Button>
							</Link>
						</>
					)}
					<Link href={routes.seller.addListing}>
						<Button className='w-full sm:w-auto'>
							<Plus className='mr-2 h-4 w-4' />
							Add Listing
						</Button>
					</Link>
				</div>
			</div>

			{/* Stats Cards */}
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Total Listings</p>
					<p className='text-2xl font-bold mt-1'>{listings.length}</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Active</p>
					<p className='text-2xl font-bold mt-1 text-green-600'>
						{listings.filter(l => l.status === 'active').length}
					</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Out of Stock</p>
					<p className='text-2xl font-bold mt-1 text-red-600'>
						{listings.filter(l => l.status === 'out_of_stock').length}
					</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Total Sold</p>
					<p className='text-2xl font-bold mt-1'>
						{listings.reduce((sum, l) => sum + l.sold, 0)}
					</p>
				</div>
			</div>

			{/* Filters */}
			<div className='bg-card border border-border rounded-lg p-4'>
				<div className='flex flex-col sm:flex-row gap-4'>
					{/* Search */}
					<div className='relative flex-1'>
						<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
						<Input
							placeholder='Search by title or author...'
							value={searchQuery}
							onChange={e => setSearchQuery(e.target.value)}
							className='pl-10'
						/>
					</div>

					{/* Status Filter */}
					<select
						value={filterStatus}
						onChange={e => setFilterStatus(e.target.value)}
						className='px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring min-w-[150px]'
					>
						<option value='all'>All Status</option>
						<option value='active'>Active</option>
						<option value='out_of_stock'>Out of Stock</option>
						<option value='draft'>Draft</option>
					</select>
				</div>
			</div>

			{/* Listings Table */}
			<div className='bg-card border border-border rounded-lg overflow-hidden'>
				{filteredListings.length === 0 ? (
					<div className='p-12 text-center'>
						<p className='text-muted-foreground mb-4'>
							{searchQuery || filterStatus !== 'all'
								? 'No listings match your filters'
								: 'You have no listings yet'}
						</p>
						{!searchQuery && filterStatus === 'all' && (
							<Link href={routes.seller.addListing}>
								<Button>
									<Plus className='h-4 w-4 mr-2' />
									Create Your First Listing
								</Button>
							</Link>
						)}
					</div>
				) : (
					<div className='overflow-x-auto'>
						<table className='w-full'>
							<thead className='bg-muted/50 border-b border-border'>
								<tr>
									<th className='px-4 py-3 text-left text-sm font-semibold'>
										Book
									</th>
									<th className='px-4 py-3 text-left text-sm font-semibold hidden md:table-cell'>
										Condition
									</th>
									<th className='px-4 py-3 text-left text-sm font-semibold'>
										Price
									</th>
									<th className='px-4 py-3 text-left text-sm font-semibold'>
										Stock
									</th>
									<th className='px-4 py-3 text-left text-sm font-semibold hidden lg:table-cell'>
										Sold
									</th>
									<th className='px-4 py-3 text-left text-sm font-semibold'>
										Status
									</th>
									<th className='px-4 py-3 text-right text-sm font-semibold'>
										Actions
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-border'>
								{filteredListings.map(listing => (
									<tr
										key={listing.id}
										className='hover:bg-muted/30 transition-colors'
									>
										<td className='px-4 py-4'>
											<div className='flex items-center gap-3'>
												<div className='w-12 h-16 bg-muted rounded flex-shrink-0 overflow-hidden relative'>
													<Image
														src={
															listing.images?.[0] ||
															'/images/placeholder-book.jpg'
														}
														alt={listing.title}
														fill
														className='object-cover'
														sizes='48px'
													/>
												</div>
												<div className='min-w-0'>
													<p className='font-medium text-sm truncate'>
														{listing.title}
													</p>
													<p className='text-sm text-muted-foreground truncate'>
														{listing.author}
													</p>
												</div>
											</div>
										</td>
										<td className='px-4 py-4 text-sm hidden md:table-cell'>
											{listing.condition}
										</td>
										<td className='px-4 py-4 text-sm font-medium'>
											${listing.price.toFixed(2)}
										</td>
										<td className='px-4 py-4 text-sm'>
											<span
												className={
													listing.stock === 0 ? 'text-red-600 font-medium' : ''
												}
											>
												{listing.stock}
											</span>
										</td>
										<td className='px-4 py-4 text-sm hidden lg:table-cell'>
											{listing.sold}
										</td>
										<td className='px-4 py-4'>
											{getStatusBadge(listing.status)}
										</td>
										<td className='px-4 py-4'>
											<div className='flex items-center justify-end gap-2'>
												<Link href={routes.seller.editListing(listing.id)}>
													<Button
														variant='ghost'
														size='sm'
														className='h-8 w-8 p-0'
													>
														<Edit className='h-4 w-4' />
													</Button>
												</Link>
												<Button
													variant='ghost'
													size='sm'
													className='h-8 w-8 p-0 text-destructive hover:text-destructive'
													onClick={() =>
														handleDelete(listing.id, listing.title)
													}
												>
													<Trash2 className='h-4 w-4' />
												</Button>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</div>

			{/* Results Summary */}
			{filteredListings.length > 0 && (
				<p className='text-sm text-muted-foreground text-center'>
					Showing {filteredListings.length} of {listings.length} listing(s)
				</p>
			)}
		</div>
	)
}

export default ProductsTab

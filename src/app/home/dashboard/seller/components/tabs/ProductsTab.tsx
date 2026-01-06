'use client'

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
	PageSizeSelector,
	Pagination,
	PaginationInfo,
} from '@/components/ui/pagination'
import routes from '@/configs/routes'
import { useDebounce } from '@/hooks/use-debounce'
import {
	useDeleteBookListing,
	useGetSellerListingsPaginated,
} from '@/hooks/use-seller'
import { BookListing, SellerListingsParams } from '@/lib/@types'
import { useUserStore } from '@/store'
import {
	AlertTriangle,
	ArrowDown,
	ArrowUp,
	ArrowUpDown,
	CheckSquare,
	Download,
	Edit,
	Eye,
	Filter,
	Heart,
	MinusSquare,
	Plus,
	Search,
	Square,
	Tag,
	Trash2,
	Upload,
	X,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Papa from 'papaparse'
import { useCallback, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { ListingsTableSkeleton, StatsCardsSkeleton } from './ListingsSkeleton'

type SortField = SellerListingsParams['sortBy']
type SortOrder = SellerListingsParams['sortOrder']

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50]
const DEFAULT_PAGE_SIZE = 10

// Delete confirmation state type
type DeleteConfirmation = { type: 'single'; id: number; title: string } | { type: 'bulk'; count: number } | null

const ProductsTab = () => {
	const user = useUserStore(state => state.user)
	const { mutate: deleteListing, isPending: isDeleting } =
		useDeleteBookListing()

	// Pagination and filtering state
	const [page, setPage] = useState(1)
	const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
	const [searchInput, setSearchInput] = useState('')
	const [filterStatus, setFilterStatus] =
		useState<SellerListingsParams['status']>('all')
	const [sortBy, setSortBy] = useState<SortField>('createdAt')
	const [sortOrder, setSortOrder] = useState<SortOrder>('desc')

	// Bulk selection state
	const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())

	// Delete confirmation dialog state
	const [deleteConfirmation, setDeleteConfirmation] = useState<DeleteConfirmation>(null)

	// Debounce search input to avoid excessive API calls
	const debouncedSearch = useDebounce(searchInput, 300)

	// Build query params
	const queryParams: SellerListingsParams = useMemo(
		() => ({
			page,
			limit: pageSize,
			search: debouncedSearch || undefined,
			status: filterStatus,
			sortBy,
			sortOrder,
		}),
		[page, pageSize, debouncedSearch, filterStatus, sortBy, sortOrder],
	)

	const { data, isLoading, isFetching } =
		useGetSellerListingsPaginated(queryParams)

	// Extract listings from paginated response
	const listings = useMemo((): BookListing[] => {
		if (!data?.result) return []
		// Paginated response has listings array
		if ('listings' in data.result && Array.isArray(data.result.listings)) {
			return data.result.listings
		}
		return []
	}, [data])

	// Extract pagination info
	const pagination = useMemo(() => {
		if (!data?.result) return null
		const raw = 'pagination' in data.result ? (data.result as any).pagination : null

		// Prefer backend-provided pagination when present.
		// Support both:
		// - New format: { page, pageSize, totalItems, totalPages, hasNext, hasPrev }
		// - Legacy format: { total, limit, has_next, page }
		if (raw) {
			if (
				typeof raw.totalItems === 'number' &&
				typeof raw.totalPages === 'number' &&
				typeof raw.pageSize === 'number'
			) {
				return raw
			}
			if (typeof raw.total === 'number' && typeof raw.limit === 'number') {
				const derivedTotalPages = Math.max(1, Math.ceil(raw.total / raw.limit))
				const currentPage = typeof raw.page === 'number' ? raw.page : 1
				return {
					page: currentPage,
					pageSize: raw.limit,
					totalItems: raw.total,
					totalPages: derivedTotalPages,
					hasNext: Boolean(raw.has_next) || currentPage < derivedTotalPages,
					hasPrev: currentPage > 1,
				}
			}
		}

		// Fallback pagination when backend doesn't support it yet
		const derivedTotalPages = Math.max(1, Math.ceil(listings.length / pageSize))
		return {
			page: 1,
			pageSize,
			totalItems: listings.length,
			totalPages: derivedTotalPages,
			hasNext: false,
			hasPrev: false,
		}
	}, [data, listings.length, pageSize])

	const totalPages = pagination?.totalPages ?? 1

	// Stats calculation
	const stats = useMemo(() => {
		const all = listings
		return {
			total: pagination?.totalItems ?? all.length,
			active: all.filter(l => l.status === 'ACTIVE').length,
			outOfStock: all.filter(l => l.status === 'SOLD_OUT').length,
			lowStock: all.filter(l => l.stock > 0 && l.stock <= 5).length,
			totalSold: all.reduce((sum, l) => sum + l.sold, 0),
		}
	}, [listings, pagination])

	// Bulk selection helpers (defined early for use in other handlers)
	const clearSelection = useCallback(() => {
		setSelectedIds(new Set())
	}, [])

	// Handlers
	const handleDelete = useCallback(
		(id: number, title: string) => {
			setDeleteConfirmation({ type: 'single', id, title })
		},
		[],
	)

	const confirmDelete = useCallback(() => {
		if (!deleteConfirmation) return
		
		if (deleteConfirmation.type === 'single') {
			deleteListing(deleteConfirmation.id)
		} else {
			// Bulk delete
			selectedIds.forEach(id => {
				deleteListing(id)
			})
			clearSelection()
		}
		setDeleteConfirmation(null)
	}, [deleteConfirmation, deleteListing, selectedIds, clearSelection])

	const handleSort = useCallback(
		(field: SortField) => {
			if (sortBy === field) {
				setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'))
			} else {
				setSortBy(field)
				setSortOrder('desc')
			}
			setPage(1) // Reset to first page on sort change
		},
		[sortBy],
	)

	const handlePageChange = useCallback((newPage: number) => {
		setPage(newPage)
		// Scroll to top of table
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}, [])

	const handlePageSizeChange = useCallback((newSize: number) => {
		setPageSize(newSize)
		setPage(1) // Reset to first page
	}, [])

	const handleSearchChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			setSearchInput(e.target.value)
			setPage(1) // Reset to first page on search
		},
		[],
	)

	const handleStatusChange = useCallback(
		(e: React.ChangeEvent<HTMLSelectElement>) => {
			setFilterStatus(e.target.value as SellerListingsParams['status'])
			setPage(1) // Reset to first page on filter change
		},
		[],
	)

	// Bulk selection handlers
	const toggleSelectAll = useCallback(() => {
		if (selectedIds.size === listings.length) {
			setSelectedIds(new Set())
		} else {
			setSelectedIds(new Set(listings.map(l => l.id)))
		}
	}, [listings, selectedIds.size])

	const toggleSelectOne = useCallback((id: number) => {
		setSelectedIds(prev => {
			const newSet = new Set(prev)
			if (newSet.has(id)) {
				newSet.delete(id)
			} else {
				newSet.add(id)
			}
			return newSet
		})
	}, [])

	const handleBulkDelete = useCallback(() => {
		const count = selectedIds.size
		setDeleteConfirmation({ type: 'bulk', count })
	}, [selectedIds, deleteListing, clearSelection])

	// Export listings to CSV
	const handleExportCSV = useCallback(() => {
		if (listings.length === 0) {
			toast.error('No listings to export')
			return
		}

		const csvData = listings.map(listing => ({
			Title: listing.title,
			Author: listing.author,
			ISBN: listing.isbn || '',
			Category: listing.category,
			Condition: listing.condition.replace('_', ' '),
			'Selling Price': `$${listing.price.toFixed(2)}`,
			'Original Price': listing.originalPrice
				? `$${listing.originalPrice.toFixed(2)}`
				: '',
			Stock: listing.stock,
			Sold: listing.sold,
			Views: listing.views ?? 0,
			Favorites: listing.favorites ?? 0,
			Status: listing.status.replace('_', ' '),
			'Created At': new Date(listing.createdAt).toLocaleDateString('en-US'),
			Publisher: listing.publisher || '',
			'Publish Year': listing.publishYear || '',
		}))

		const csv = Papa.unparse(csvData)
		const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
		const link = document.createElement('a')
		const url = URL.createObjectURL(blob)
		link.setAttribute('href', url)
		link.setAttribute(
			'download',
			`listings-export-${new Date().toISOString().split('T')[0]}.csv`,
		)
		link.style.visibility = 'hidden'
		document.body.appendChild(link)
		link.click()
		document.body.removeChild(link)

		toast.success(`Exported ${listings.length} listing(s) to CSV`)
	}, [listings])

	// Check if any filters are active
	const hasActiveFilters = useMemo(() => {
		return searchInput !== '' || filterStatus !== 'all'
	}, [searchInput, filterStatus])

	// Clear all filters
	const clearAllFilters = useCallback(() => {
		setSearchInput('')
		setFilterStatus('all')
		setSortBy('createdAt')
		setSortOrder('desc')
		setPage(1)
	}, [])

	// Checkbox icon helper
	const getCheckboxIcon = () => {
		if (selectedIds.size === 0) {
			return <Square className='h-5 w-5' />
		}
		if (selectedIds.size === listings.length) {
			return <CheckSquare className='h-5 w-5' />
		}
		return <MinusSquare className='h-5 w-5' />
	}

	const getStatusBadge = (status: BookListing['status']) => {
		const badges: Record<string, string> = {
			ACTIVE: 'bg-green-100 text-green-800 border-green-200',
			DRAFT: 'bg-gray-100 text-gray-800 border-gray-200',
			SOLD_OUT: 'bg-red-100 text-red-800 border-red-200',
			PAUSED: 'bg-yellow-100 text-yellow-800 border-yellow-200',
			INACTIVE: 'bg-slate-100 text-slate-800 border-slate-200',
			REMOVED: 'bg-red-100 text-red-800 border-red-200',
		}
		const labels: Record<string, string> = {
			ACTIVE: 'Active',
			DRAFT: 'Draft',
			SOLD_OUT: 'Sold Out',
			PAUSED: 'Paused',
			INACTIVE: 'Inactive',
			REMOVED: 'Removed',
		}
		return (
			<span
				className={`px-2 py-1 rounded-full text-xs font-medium border ${badges[status] || badges.DRAFT}`}
			>
				{labels[status] || status}
			</span>
		)
	}

	const getSortIcon = (field: SortField) => {
		if (sortBy !== field)
			return <ArrowUpDown className='h-4 w-4 text-muted-foreground' />
		return sortOrder === 'asc' ? (
			<ArrowUp className='h-4 w-4' />
		) : (
			<ArrowDown className='h-4 w-4' />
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
					<Button
						variant='outline'
						onClick={handleExportCSV}
						disabled={listings.length === 0}
						className='w-full sm:w-auto'
					>
						<Download className='mr-2 h-4 w-4' />
						Export CSV
					</Button>
					<Link href={routes.seller.addListing}>
						<Button className='w-full sm:w-auto'>
							<Plus className='mr-2 h-4 w-4' />
							Add Listing
						</Button>
					</Link>
				</div>
			</div>

			{/* Stats Cards */}
			{isLoading ? (
				<StatsCardsSkeleton />
			) : (
				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4'>
					<div className='bg-card border border-border rounded-lg p-4'>
						<p className='text-sm text-muted-foreground'>Total Listings</p>
						<p className='text-2xl font-bold mt-1'>{stats.total}</p>
					</div>
					<div className='bg-card border border-border rounded-lg p-4'>
						<p className='text-sm text-muted-foreground'>Active</p>
						<p className='text-2xl font-bold mt-1 text-green-600'>
							{stats.active}
						</p>
					</div>
					<div className='bg-card border border-border rounded-lg p-4'>
						<p className='text-sm text-muted-foreground'>Out of Stock</p>
						<p className='text-2xl font-bold mt-1 text-red-600'>
							{stats.outOfStock}
						</p>
					</div>
					{stats.lowStock > 0 && (
						<div className='bg-amber-50 border border-amber-200 rounded-lg p-4'>
							<p className='text-sm text-amber-700 flex items-center gap-1'>
								<AlertTriangle className='h-3.5 w-3.5' />
								Low Stock
							</p>
							<p className='text-2xl font-bold mt-1 text-amber-600'>
								{stats.lowStock}
							</p>
						</div>
					)}
					<div className='bg-card border border-border rounded-lg p-4'>
						<p className='text-sm text-muted-foreground'>Total Sold</p>
						<p className='text-2xl font-bold mt-1'>{stats.totalSold}</p>
					</div>
				</div>
			)}

			{/* Filters */}
			<div className='bg-card border border-border rounded-lg p-4'>
				<div className='flex flex-col sm:flex-row gap-4'>
					{/* Search */}
					<div className='relative flex-1'>
						<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
						<Input
							placeholder='Search by title or author...'
							value={searchInput}
							onChange={handleSearchChange}
							className='pl-10'
						/>
					</div>

					{/* Status Filter */}
					<select
						value={filterStatus}
						onChange={handleStatusChange}
						className='px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring min-w-[150px]'
					>
						<option value='all'>All Status</option>
						<option value='ACTIVE'>Active</option>
						<option value='SOLD_OUT'>Sold Out</option>
						<option value='DRAFT'>Draft</option>
						<option value='PAUSED'>Paused</option>
					</select>

					{/* Sort Dropdown */}
					<select
						value={`${sortBy}-${sortOrder}`}
						onChange={e => {
							const [field, order] = e.target.value.split('-') as [
								SortField,
								SortOrder,
							]
							setSortBy(field)
							setSortOrder(order)
							setPage(1)
						}}
						className='px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring min-w-[180px]'
					>
						<option value='createdAt-desc'>Newest First</option>
						<option value='createdAt-asc'>Oldest First</option>
						<option value='price-desc'>Price: High to Low</option>
						<option value='price-asc'>Price: Low to High</option>
						<option value='sold-desc'>Best Selling</option>
						<option value='stock-asc'>Low Stock First</option>
						<option value='title-asc'>Title: A-Z</option>
						<option value='title-desc'>Title: Z-A</option>
					</select>
				</div>

				{/* Active Filter Chips */}
				{hasActiveFilters && (
					<div className='flex items-center gap-2 mt-3 flex-wrap'>
						<Filter className='h-4 w-4 text-muted-foreground' />
						<span className='text-sm text-muted-foreground'>
							Active filters:
						</span>

						{searchInput && (
							<span className='inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium'>
								Search: &quot;{searchInput.slice(0, 20)}
								{searchInput.length > 20 ? '...' : ''}&quot;
								<button
									onClick={() => setSearchInput('')}
									className='ml-1 hover:text-primary/70'
									aria-label='Clear search filter'
								>
									<X className='h-3 w-3' />
								</button>
							</span>
						)}

						{filterStatus && filterStatus !== 'all' && (
							<span className='inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium'>
								Status:{' '}
								{filterStatus === 'SOLD_OUT'
									? 'Sold Out'
									: filterStatus.charAt(0) + filterStatus.slice(1).toLowerCase()}
								<button
									onClick={() => setFilterStatus('all')}
									className='ml-1 hover:text-primary/70'
									aria-label='Clear status filter'
								>
									<X className='h-3 w-3' />
								</button>
							</span>
						)}

						<button
							onClick={clearAllFilters}
							className='text-xs text-muted-foreground hover:text-foreground underline underline-offset-2'
						>
							Clear all
						</button>
					</div>
				)}
			</div>

			{/* Loading Overlay */}
			{isFetching && !isLoading && (
				<div className='fixed top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg z-50 flex items-center gap-2'>
					<div className='w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin' />
					<span className='text-sm font-medium'>Updating...</span>
				</div>
			)}

			{/* Bulk Action Bar */}
			{selectedIds.size > 0 && (
				<div className='bg-primary/10 border border-primary/20 rounded-lg p-4 flex items-center justify-between'>
					<div className='flex items-center gap-2'>
						<span className='text-sm font-medium'>
							{selectedIds.size} item{selectedIds.size > 1 ? 's' : ''} selected
						</span>
						<Button
							variant='ghost'
							size='sm'
							onClick={clearSelection}
							className='h-8 px-2'
						>
							<X className='h-4 w-4' />
						</Button>
					</div>
					<div className='flex items-center gap-2'>
						<Button
							variant='outline'
							size='sm'
							onClick={handleBulkDelete}
							disabled={isDeleting}
							className='text-destructive hover:text-destructive'
						>
							<Trash2 className='h-4 w-4 mr-2' />
							Delete Selected
						</Button>
					</div>
				</div>
			)}

			{/* Listings Table */}
			{isLoading ? (
				<ListingsTableSkeleton rows={pageSize} />
			) : listings.length === 0 ? (
				<div className='bg-card border border-border rounded-lg p-12 text-center'>
					<p className='text-muted-foreground mb-4'>
						{searchInput || filterStatus !== 'all'
							? 'No listings match your filters'
							: 'You have no listings yet'}
					</p>
					{!searchInput && filterStatus === 'all' && (
						<Link href={routes.seller.addListing}>
							<Button>
								<Plus className='h-4 w-4 mr-2' />
								Create Your First Listing
							</Button>
						</Link>
					)}
				</div>
			) : (
				<>
					{/* Mobile Card View */}
					<div className='md:hidden space-y-3'>
						{listings.map(listing => (
							<div
								key={listing.id}
								className={`bg-card border border-border rounded-lg p-4 ${selectedIds.has(listing.id) ? 'ring-2 ring-primary' : ''}`}
							>
								<div className='flex gap-3'>
									{/* Selection Checkbox */}
									<button
										onClick={() => toggleSelectOne(listing.id)}
										className='flex-shrink-0 self-start mt-1'
									>
										{selectedIds.has(listing.id) ? (
											<CheckSquare className='h-5 w-5 text-primary' />
										) : (
											<Square className='h-5 w-5 text-muted-foreground' />
										)}
									</button>

									{/* Book Image */}
									<div className='w-16 h-20 bg-muted rounded flex-shrink-0 overflow-hidden relative'>
										<Image
											src={
												listing.images?.[0] || '/images/placeholder-book.jpg'
											}
											alt={listing.title}
											fill
											className='object-cover'
											sizes='64px'
										/>
									</div>

									{/* Book Info */}
									<div className='flex-1 min-w-0'>
										<div className='flex items-start justify-between gap-2'>
											<div>
												<h3 className='font-medium text-sm line-clamp-2'>
													{listing.title}
												</h3>
												<p className='text-sm text-muted-foreground truncate'>
													{listing.author}
												</p>
											</div>
											{getStatusBadge(listing.status)}
										</div>

										{/* Price and Stock Row */}
										<div className='flex items-center gap-4 mt-2'>
											<span className='text-lg font-bold text-primary'>
												${listing.price.toFixed(2)}
											</span>
											<span
												className={`text-sm flex items-center gap-1 ${
													listing.stock === 0
														? 'text-red-600'
														: listing.stock <= 5
															? 'text-amber-600'
															: 'text-muted-foreground'
												}`}
											>
												{listing.stock <= 5 && listing.stock > 0 && (
													<AlertTriangle className='h-3 w-3' />
												)}
												Stock: {listing.stock}
											</span>
										</div>

										{/* Stats Row */}
										<div className='flex items-center gap-4 mt-2 text-xs text-muted-foreground'>
											<span className='capitalize'>
												{listing.condition.replace('_', ' ')}
											</span>
											<span className='flex items-center gap-1'>
												<Tag className='h-3 w-3' />
												{listing.sold} sold
											</span>
											{listing.views !== undefined && (
												<span className='flex items-center gap-1'>
													<Eye className='h-3 w-3' />
													{listing.views}
												</span>
											)}
										</div>

										{/* Action Buttons */}
										<div className='flex items-center gap-2 mt-3 pt-3 border-t border-border'>
											<Link
												href={routes.seller.editListing(listing.id)}
												className='flex-1'
											>
												<Button
													variant='outline'
													size='sm'
													className='w-full h-8'
												>
													<Edit className='h-3.5 w-3.5 mr-1' />
													Edit
												</Button>
											</Link>
											<Button
												variant='outline'
												size='sm'
												className='h-8 px-3 text-destructive hover:text-destructive border-destructive/30 hover:bg-destructive/10'
												onClick={() => handleDelete(listing.id, listing.title)}
												disabled={isDeleting}
											>
												<Trash2 className='h-3.5 w-3.5' />
											</Button>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>

					{/* Desktop Table View */}
					<div className='hidden md:block bg-card border border-border rounded-lg overflow-hidden'>
						<div className='overflow-x-auto'>
							<table className='w-full'>
								<thead className='bg-muted/50 border-b border-border'>
									<tr>
										<th className='px-4 py-3 w-10'>
											<button
												onClick={toggleSelectAll}
												className='flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors'
												title={
													selectedIds.size === listings.length
														? 'Deselect all'
														: 'Select all'
												}
											>
												{getCheckboxIcon()}
											</button>
										</th>
										<th className='px-4 py-3 text-left text-sm font-semibold'>
											<button
												onClick={() => handleSort('title')}
												className='flex items-center gap-1 hover:text-foreground transition-colors'
											>
												Book
												{getSortIcon('title')}
											</button>
										</th>
										<th className='px-4 py-3 text-left text-sm font-semibold hidden md:table-cell'>
											Condition
										</th>
										<th className='px-4 py-3 text-left text-sm font-semibold'>
											<button
												onClick={() => handleSort('price')}
												className='flex items-center gap-1 hover:text-foreground transition-colors'
											>
												Price
												{getSortIcon('price')}
											</button>
										</th>
										<th className='px-4 py-3 text-left text-sm font-semibold'>
											<button
												onClick={() => handleSort('stock')}
												className='flex items-center gap-1 hover:text-foreground transition-colors'
											>
												Stock
												{getSortIcon('stock')}
											</button>
										</th>
										<th className='px-4 py-3 text-left text-sm font-semibold hidden lg:table-cell'>
											<button
												onClick={() => handleSort('sold')}
												className='flex items-center gap-1 hover:text-foreground transition-colors'
											>
												Sold
												{getSortIcon('sold')}
											</button>
										</th>
										<th className='px-4 py-3 text-left text-sm font-semibold hidden xl:table-cell'>
											<span className='flex items-center gap-1'>
												<Eye className='h-4 w-4' />
												Views
											</span>
										</th>
										<th className='px-4 py-3 text-left text-sm font-semibold hidden xl:table-cell'>
											<span className='flex items-center gap-1'>
												<Heart className='h-4 w-4' />
												Favorites
											</span>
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
									{listings.map(listing => (
										<tr
											key={listing.id}
											className={`hover:bg-muted/30 transition-colors ${selectedIds.has(listing.id) ? 'bg-primary/5' : ''}`}
										>
											<td className='px-4 py-4 w-10'>
												<button
													onClick={() => toggleSelectOne(listing.id)}
													className='flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors'
												>
													{selectedIds.has(listing.id) ? (
														<CheckSquare className='h-5 w-5 text-primary' />
													) : (
														<Square className='h-5 w-5' />
													)}
												</button>
											</td>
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
														<p className='font-medium text-sm truncate max-w-[200px]'>
															{listing.title}
														</p>
														<p className='text-sm text-muted-foreground truncate max-w-[200px]'>
															{listing.author}
														</p>
													</div>
												</div>
											</td>
											<td className='px-4 py-4 text-sm hidden md:table-cell capitalize'>
												{listing.condition.replace('_', ' ')}
											</td>
											<td className='px-4 py-4 text-sm font-medium'>
												${listing.price.toFixed(2)}
											</td>
											<td className='px-4 py-4 text-sm'>
												<span
													className={`flex items-center gap-1 ${
														listing.stock === 0
															? 'text-red-600 font-medium'
															: listing.stock <= 5
																? 'text-amber-600 font-medium'
																: ''
													}`}
												>
													{listing.stock <= 5 && listing.stock > 0 && (
														<AlertTriangle className='h-3.5 w-3.5' />
													)}
													{listing.stock}
													{listing.stock === 0 && (
														<span className='ml-1 text-xs'>(None)</span>
													)}
												</span>
											</td>
											<td className='px-4 py-4 text-sm hidden lg:table-cell'>
												{listing.sold}
											</td>
											<td className='px-4 py-4 text-sm hidden xl:table-cell'>
												<span className='flex items-center gap-1 text-muted-foreground'>
													<Eye className='h-3.5 w-3.5' />
													{listing.views ?? '-'}
												</span>
											</td>
											<td className='px-4 py-4 text-sm hidden xl:table-cell'>
												<span className='flex items-center gap-1 text-muted-foreground'>
													<Heart className='h-3.5 w-3.5' />
													{listing.favorites ?? '-'}
												</span>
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
															title='Edit listing'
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
														disabled={isDeleting}
														title='Delete listing'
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
					</div>
				</>
			)}

			{/* Pagination Footer */}
			{!isLoading && listings.length > 0 && pagination && (
				<div className='flex flex-col sm:flex-row items-center justify-between gap-4 pt-4'>
					<div className='flex items-center gap-4'>
						<PaginationInfo
							currentPage={page}
							pageSize={pageSize}
							totalItems={pagination.totalItems}
						/>
						<PageSizeSelector
							pageSize={pageSize}
							onPageSizeChange={handlePageSizeChange}
							options={ITEMS_PER_PAGE_OPTIONS}
						/>
					</div>
					<Pagination
						currentPage={page}
						totalPages={totalPages}
						onPageChange={handlePageChange}
					/>
				</div>
			)}

			{/* Delete Confirmation Dialog */}
			<AlertDialog open={!!deleteConfirmation} onOpenChange={() => setDeleteConfirmation(null)}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>
							{deleteConfirmation?.type === 'bulk' 
								? `Delete ${deleteConfirmation.count} listing${deleteConfirmation.count > 1 ? 's' : ''}?`
								: 'Delete listing?'}
						</AlertDialogTitle>
						<AlertDialogDescription>
							{deleteConfirmation?.type === 'bulk' 
								? `Are you sure you want to delete ${deleteConfirmation.count} selected listing${deleteConfirmation.count > 1 ? 's' : ''}? This action cannot be undone.`
								: `Are you sure you want to delete "${deleteConfirmation?.title}"? This action cannot be undone.`}
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction 
							onClick={confirmDelete} 
							className='bg-red-600 hover:bg-red-700'
							disabled={isDeleting}
						>
							{isDeleting ? 'Deleting...' : 'Delete'}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}

export default ProductsTab

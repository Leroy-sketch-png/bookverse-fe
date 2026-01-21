'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
	PageSizeSelector,
	Pagination,
	PaginationInfo,
} from '@/components/ui/pagination'
import { useDebounce } from '@/hooks/use-debounce'
import {
	useGetSellerOrdersPaginated,
	useUpdateOrderStatus,
} from '@/hooks/use-seller'
import { SellerOrder, SellerOrdersParams } from '@/lib/@types'
import { formatCurrency } from '@/lib/utils'
import {
	AlertTriangle,
	ArrowDown,
	ArrowUp,
	ArrowUpDown,
	CheckCircle2,
	CheckSquare,
	Clock,
	Download,
	Filter,
	MinusSquare,
	Package,
	Search,
	Square,
	Truck,
	X,
} from 'lucide-react'
import Image from 'next/image'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'
import Papa from 'papaparse'
import { useCallback, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import {
	OrdersCardsSkeleton,
	OrdersFiltersSkeleton,
	OrdersStatsSkeleton,
} from './OrdersSkeleton'

type SortField = SellerOrdersParams['sortBy']
type SortOrder = SellerOrdersParams['sortOrder']
type DateRange = SellerOrdersParams['dateRange']
type OrderStatus = SellerOrder['status']

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50]
const DEFAULT_PAGE_SIZE = 10

const OrdersTab = () => {
	const { mutate: updateStatus } = useUpdateOrderStatus()

	// Pagination and filtering state
	const [page, setPage] = useState(1)
	const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
	const [searchInput, setSearchInput] = useState('')
	const [filterStatus, setFilterStatus] =
		useState<SellerOrdersParams['status']>('all')
	const [sortBy, setSortBy] = useState<SortField>('createdAt')
	const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
	const [dateRange, setDateRange] = useState<DateRange>('all')

	// Bulk selection state
	const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())

	// Modal state
	const [showTrackingModal, setShowTrackingModal] = useState<number | null>(
		null,
	)
	const [trackingNumber, setTrackingNumber] = useState('')
	const [showBulkShipModal, setShowBulkShipModal] = useState(false)
	const [bulkTrackingNumbers, setBulkTrackingNumbers] = useState<
		Record<number, string>
	>({})

	// Debounce search input
	const debouncedSearch = useDebounce(searchInput, 300)

	// Build query params
	const queryParams: SellerOrdersParams = useMemo(
		() => ({
			page,
			limit: pageSize,
			search: debouncedSearch || undefined,
			status: filterStatus,
			sortBy,
			sortOrder,
			dateRange,
		}),
		[
			page,
			pageSize,
			debouncedSearch,
			filterStatus,
			sortBy,
			sortOrder,
			dateRange,
		],
	)

	const { data, isLoading, isFetching } =
		useGetSellerOrdersPaginated(queryParams)

	// Extract orders from paginated response
	const orders: SellerOrder[] = useMemo(() => {
		if (!data?.result) return []
		if ('data' in data.result && Array.isArray(data.result.data)) {
			return data.result.data as SellerOrder[]
		}
		// Fallback for non-paginated response
		if (Array.isArray(data.result)) {
			return data.result as SellerOrder[]
		}
		return []
	}, [data])

	// Extract pagination info
	const pagination = useMemo(() => {
		if (!data?.result) return null
		if ('meta' in data.result && data.result.meta) {
			return data.result.meta
		}
		// Fallback pagination
		return {
			totalItems: orders.length,
			limit: pageSize,
			page: 1,
			hasNext: false,
			hasPrev: false,
			totalPages: 1,
		}
	}, [data, orders.length, pageSize])

	const totalPages = pagination?.totalPages ?? 1

	// Check if order is urgent (pending > 24 hours)
	const isUrgent = useCallback((order: SellerOrder): boolean => {
		if (order.status !== 'PENDING') return false
		const hoursSinceCreated =
			(Date.now() - new Date(order.createdAt).getTime()) / (1000 * 60 * 60)
		return hoursSinceCreated > 24
	}, [])

	// Stats calculation
	const stats = useMemo(() => {
		const all = orders
		return {
			total: pagination?.totalItems ?? all.length,
			pending: all.filter(o => o.status === 'PENDING').length,
			processing: all.filter(o => o.status === 'PROCESSING').length,
			shipped: all.filter(o => o.status === 'SHIPPED').length,
			urgent: all.filter(o => isUrgent(o)).length,
		}
	}, [orders, pagination, isUrgent])

	// Handlers
	const handleSort = useCallback(
		(field: SortField) => {
			if (sortBy === field) {
				setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'))
			} else {
				setSortBy(field)
				setSortOrder('desc')
			}
			setPage(1)
		},
		[sortBy],
	)

	const handlePageChange = useCallback((newPage: number) => {
		setPage(newPage)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}, [])

	const handlePageSizeChange = useCallback((newSize: number) => {
		setPageSize(newSize)
		setPage(1)
	}, [])

	const handleSearchChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			setSearchInput(e.target.value)
			setPage(1)
		},
		[],
	)

	const handleStatusChange = useCallback(
		(e: React.ChangeEvent<HTMLSelectElement>) => {
			setFilterStatus(e.target.value as SellerOrdersParams['status'])
			setPage(1)
		},
		[],
	)

	const handleDateRangeChange = useCallback(
		(e: React.ChangeEvent<HTMLSelectElement>) => {
			setDateRange(e.target.value as DateRange)
			setPage(1)
		},
		[],
	)

	// Bulk selection handlers
	const toggleSelectAll = useCallback(() => {
		if (selectedIds.size === orders.length) {
			setSelectedIds(new Set())
		} else {
			setSelectedIds(new Set(orders.map(o => o.id)))
		}
	}, [orders, selectedIds.size])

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

	const clearSelection = useCallback(() => {
		setSelectedIds(new Set())
	}, [])

	// Get selected orders that can be shipped (status === 'processing')
	const selectedProcessingOrders = useMemo(() => {
		return orders.filter(
			o => selectedIds.has(o.id) && o.status === 'PROCESSING',
		)
	}, [orders, selectedIds])

	const handleMarkAsProcessing = useCallback(
		(orderId: number) => {
			updateStatus({
				id: orderId,
				data: { status: 'PROCESSING' },
			})
		},
		[updateStatus],
	)

	const handleMarkAsDelivered = useCallback(
		(orderId: number) => {
			updateStatus({
				id: orderId,
				data: { status: 'DELIVERED' },
			})
		},
		[updateStatus],
	)

	const handleShipOrder = useCallback(
		(orderId: number) => {
			if (!trackingNumber.trim()) {
				toast.error('Please enter a tracking number')
				return
			}

			updateStatus({
				id: orderId,
				data: {
					status: 'SHIPPED',
					trackingNumber: trackingNumber,
				},
			})
			setShowTrackingModal(null)
			setTrackingNumber('')
		},
		[trackingNumber, updateStatus],
	)

	const handleBulkShip = useCallback(() => {
		const ordersToShip = selectedProcessingOrders.filter(o =>
			bulkTrackingNumbers[o.id]?.trim(),
		)

		if (ordersToShip.length === 0) {
			toast.error('Please enter tracking numbers for at least one order')
			return
		}

		ordersToShip.forEach(order => {
			updateStatus({
				id: order.id,
				data: {
					status: 'SHIPPED',
					trackingNumber: bulkTrackingNumbers[order.id],
				},
			})
		})

		setShowBulkShipModal(false)
		setBulkTrackingNumbers({})
		clearSelection()
		toast.success(`Shipped ${ordersToShip.length} order(s)`)
	}, [
		selectedProcessingOrders,
		bulkTrackingNumbers,
		updateStatus,
		clearSelection,
	])

	// Export orders to CSV
	const handleExportCSV = useCallback(() => {
		if (orders.length === 0) {
			toast.error('No orders to export')
			return
		}

		// Prepare data for CSV
		const csvData = orders.map(order => ({
			'Order Number': order.orderNumber,
			Status: order.status,
			'Order Date': new Date(order.createdAt).toLocaleDateString('vi-VN'),
			'Buyer Name': order.buyerName,
			'Shipping Address': `${order.shippingAddress.addressLine1}, ${order.shippingAddress.city}${order.shippingAddress.postalCode ? ` ${order.shippingAddress.postalCode}` : ''}`,
			'Total Amount': formatCurrency(order.totalPrice),
			'Items Count': order.books.reduce((sum, item) => sum + item.quantity, 0),
			Books: order.books.map(item => `${item.title} (x${item.quantity})`).join('; '),
		}))

		const csv = Papa.unparse(csvData)

		// Create and download file
		const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
		const link = document.createElement('a')
		const url = URL.createObjectURL(blob)
		link.setAttribute('href', url)
		link.setAttribute(
			'download',
			`orders-export-${new Date().toISOString().split('T')[0]}.csv`,
		)
		link.style.visibility = 'hidden'
		document.body.appendChild(link)
		link.click()
		document.body.removeChild(link)

		toast.success(`Exported ${orders.length} order(s) to CSV`)
	}, [orders])

	// Check if any filters are active
	const hasActiveFilters = useMemo(() => {
		return (
			searchInput !== '' ||
			(filterStatus && filterStatus !== 'all') ||
			(dateRange && dateRange !== 'all')
		)
	}, [searchInput, filterStatus, dateRange])

	// Clear all filters
	const clearAllFilters = useCallback(() => {
		setSearchInput('')
		setFilterStatus('all')
		setDateRange('all')
		setSortBy('createdAt')
		setSortOrder('desc')
		setPage(1)
	}, [])

	// Get date range label
	const getDateRangeLabel = useCallback((range: DateRange) => {
		const labels: Record<string, string> = {
			'7d': 'Last 7 Days',
			'30d': 'Last 30 Days',
			'3mo': 'Last 3 Months',
			all: 'All Time',
		}
		return labels[range || 'all'] || 'All Time'
	}, [])

	// Checkbox icon helper
	const getCheckboxIcon = () => {
		if (selectedIds.size === 0) {
			return <Square className='h-5 w-5' />
		}
		if (selectedIds.size === orders.length) {
			return <CheckSquare className='h-5 w-5' />
		}
		return <MinusSquare className='h-5 w-5' />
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

	const getStatusBadge = (status: OrderStatus) => {
		const badges: Record<string, string> = {
			PENDING: 'bg-warning/10 text-warning border-warning/30',
			CONFIRMED: 'bg-burgundy/10 text-burgundy border-burgundy/30',
			PROCESSING: 'bg-burgundy/10 text-burgundy border-burgundy/30',
			SHIPPED: 'bg-burgundy/10 text-burgundy border-burgundy/30',
			DELIVERED: 'bg-success/10 text-success border-success/30',
			CANCELLED: 'bg-error/10 text-error border-error/30',
			REFUNDED: 'bg-stone/10 text-charcoal border-stone/30',
		}
		const labels: Record<string, string> = {
			PENDING: 'Pending',
			CONFIRMED: 'Confirmed',
			PROCESSING: 'Processing',
			SHIPPED: 'Shipped',
			DELIVERED: 'Delivered',
			CANCELLED: 'Cancelled',
			REFUNDED: 'Refunded',
		}
		return (
			<span
				className={`px-2 py-1 rounded-full text-xs font-medium border ${badges[status] || badges.PENDING}`}
			>
				{labels[status] || status}
			</span>
		)
	}

	const formatDate = (date: Date | string) => {
		const dateObj = typeof date === 'string' ? new Date(date) : date
		return dateObj.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	// Loading state with skeletons
	if (isLoading) {
		return (
			<div className='space-y-6'>
				<div>
					<h2 className='text-2xl font-bold'>Orders</h2>
					<p className='text-muted-foreground mt-1'>
						Manage your incoming orders
					</p>
				</div>
				<OrdersStatsSkeleton />
				<OrdersFiltersSkeleton />
				<OrdersCardsSkeleton rows={5} />
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			{/* Header */}
			<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
				<div>
					<h2 className='text-2xl font-bold'>Orders</h2>
					<p className='text-muted-foreground mt-1'>
						Manage your incoming orders
					</p>
				</div>
				<Button
					variant='outline'
					onClick={handleExportCSV}
					disabled={orders.length === 0}
				>
					<Download className='h-4 w-4 mr-2' />
					Export CSV
				</Button>
			</div>

			{/* Stats Cards - 5 columns on large screens */}
			<div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4'>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Total Orders</p>
					<p className='text-2xl font-bold mt-1'>{stats.total}</p>
				</div>
				{stats.urgent > 0 && (
					<div className='bg-card border border-red-200 rounded-lg p-4'>
						<p className='text-sm text-red-600 font-medium flex items-center gap-1'>
							<AlertTriangle className='h-3 w-3' />
							Needs Attention
						</p>
						<p className='text-2xl font-bold mt-1 text-red-600'>
							{stats.urgent}
						</p>
					</div>
				)}
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Pending</p>
					<p className='text-2xl font-bold mt-1 text-warning'>
						{stats.pending}
					</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Processing</p>
					<p className='text-2xl font-bold mt-1 text-burgundy'>
						{stats.processing}
					</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Shipped</p>
					<p className='text-2xl font-bold mt-1 text-burgundy'>
						{stats.shipped}
					</p>
				</div>
			</div>

			{/* Bulk Actions Bar */}
			{selectedIds.size > 0 && (
				<div className='bg-muted/50 rounded-lg p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3'>
					<span className='text-sm font-medium'>
						{selectedIds.size} order(s) selected
					</span>
					<div className='flex flex-wrap gap-2'>
						<Button variant='outline' size='sm' onClick={clearSelection}>
							<X className='h-4 w-4 mr-1' />
							Clear
						</Button>
						{selectedProcessingOrders.length > 0 && (
							<Button
								size='sm'
								onClick={() => {
									// Initialize tracking numbers for bulk ship
									const initial: Record<string, string> = {}
									selectedProcessingOrders.forEach(o => {
										initial[o.id] = ''
									})
									setBulkTrackingNumbers(initial)
									setShowBulkShipModal(true)
								}}
							>
								<Truck className='h-4 w-4 mr-1' />
								Ship {selectedProcessingOrders.length} Order(s)
							</Button>
						)}
					</div>
				</div>
			)}

			{/* Filters */}
			<div className='bg-card border border-border rounded-lg p-4'>
				<div className='flex flex-col gap-4'>
					{/* First row: Search and main filters */}
					<div className='flex flex-col sm:flex-row gap-4'>
						{/* Search */}
						<div className='relative flex-1'>
							<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
							<Input
								placeholder='Search by order number, book, or buyer...'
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
							<option value='pending'>Pending</option>
							<option value='processing'>Processing</option>
							<option value='shipped'>Shipped</option>
							<option value='delivered'>Delivered</option>
							<option value='cancelled'>Cancelled</option>
						</select>

						{/* Date Range Filter */}
						<select
							value={dateRange}
							onChange={handleDateRangeChange}
							className='px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring min-w-[140px]'
						>
							<option value='all'>All Time</option>
							<option value='7d'>Last 7 Days</option>
							<option value='30d'>Last 30 Days</option>
							<option value='3mo'>Last 3 Months</option>
						</select>
					</div>

					{/* Second row: Sort options */}
					<div className='flex flex-wrap items-center gap-2'>
						<span className='text-sm text-muted-foreground'>Sort by:</span>
						<Button
							variant={sortBy === 'createdAt' ? 'secondary' : 'ghost'}
							size='sm'
							onClick={() => handleSort('createdAt')}
							className='h-8'
						>
							Date {getSortIcon('createdAt')}
						</Button>
						<Button
							variant={sortBy === 'total' ? 'secondary' : 'ghost'}
							size='sm'
							onClick={() => handleSort('total')}
							className='h-8'
						>
							Amount {getSortIcon('total')}
						</Button>
						<Button
							variant={sortBy === 'orderNumber' ? 'secondary' : 'ghost'}
							size='sm'
							onClick={() => handleSort('orderNumber')}
							className='h-8'
						>
							Order # {getSortIcon('orderNumber')}
						</Button>
					</div>

					{/* Active Filter Chips */}
					{hasActiveFilters && (
						<div className='flex items-center gap-2 flex-wrap pt-2 border-t border-border'>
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
									{filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)}
									<button
										onClick={() => setFilterStatus('all')}
										className='ml-1 hover:text-primary/70'
										aria-label='Clear status filter'
									>
										<X className='h-3 w-3' />
									</button>
								</span>
							)}

							{dateRange && dateRange !== 'all' && (
								<span className='inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium'>
									Date: {getDateRangeLabel(dateRange)}
									<button
										onClick={() => setDateRange('all')}
										className='ml-1 hover:text-primary/70'
										aria-label='Clear date filter'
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
			</div>

			{/* Loading overlay for refetching */}
			{isFetching && !isLoading && (
				<div className='text-center text-sm text-muted-foreground py-2'>
					Updating...
				</div>
			)}

			{/* Orders List */}
			<div className='space-y-4'>
				{orders.length === 0 ? (
					<div className='bg-card border border-border rounded-lg p-12 text-center'>
						<Package className='h-12 w-12 mx-auto text-muted-foreground mb-4' />
						<p className='text-muted-foreground'>
							{searchInput || filterStatus !== 'all' || dateRange !== 'all'
								? 'No orders match your filters'
								: 'You have no orders yet'}
						</p>
					</div>
				) : (
					<>
						{/* Select All Row */}
						<div className='flex items-center gap-3 px-2'>
							<button
								onClick={toggleSelectAll}
								className='text-muted-foreground hover:text-foreground transition-colors'
								aria-label='Select all orders'
							>
								{getCheckboxIcon()}
							</button>
							<span className='text-sm text-muted-foreground'>
								{selectedIds.size > 0
									? `${selectedIds.size} selected`
									: 'Select all'}
							</span>
						</div>

						{orders.map(order => (
							<div
								key={order.id}
								className={`bg-card border rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow ${
									isUrgent(order)
										? 'border-red-300 bg-red-50/50 dark:bg-red-950/20'
										: 'border-border'
								} ${selectedIds.has(order.id) ? 'ring-2 ring-primary' : ''}`}
							>
								{/* Order Header */}
								<div className='flex flex-col sm:flex-row justify-between items-start gap-4 mb-4'>
									<div className='flex items-start gap-3'>
										{/* Checkbox */}
										<button
											onClick={() => toggleSelectOne(order.id)}
											className='text-muted-foreground hover:text-foreground transition-colors mt-1'
											aria-label={`Select order ${order.orderNumber}`}
										>
											{selectedIds.has(order.id) ? (
												<CheckSquare className='h-5 w-5 text-primary' />
											) : (
												<Square className='h-5 w-5' />
											)}
										</button>

										<div>
											<div className='flex flex-wrap items-center gap-2 mb-1'>
												<h3 className='font-semibold text-lg'>
													{order.orderNumber}
												</h3>
												{getStatusBadge(order.status)}
												{isUrgent(order) && (
													<span className='flex items-center gap-1 text-xs text-red-600 font-medium'>
														<Clock className='h-3 w-3' />
														Needs attention
													</span>
												)}
											</div>
											<p className='text-sm text-muted-foreground'>
												{formatDate(order.createdAt)}
											</p>
										</div>
									</div>
									<p className='text-lg font-bold'>
										{formatCurrency(order.totalPrice)}
									</p>
								</div>
								
								{/* Order Content */}
								<div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-4'>
									{/* Book Info */}
									<div className='space-y-3'>
										{(order.books ?? []).map((item, index) => (
											<div key={index} className='flex items-start gap-4'>
												<div className='w-12 h-16 sm:w-16 sm:h-20 bg-muted rounded flex-shrink-0 overflow-hidden relative'>
													<Image
														src={item.image || DEFAULT_BOOK_COVER}
														alt={item.title || 'Book'}
														fill
														className='object-cover'
														sizes='64px'
														onError={(e) => { e.currentTarget.src = DEFAULT_BOOK_COVER }}
													/>
												</div>
												<div className='min-w-0'>
													<p className='font-medium truncate'>{item.title || 'Unknown Book'}</p>
													<p className='text-sm text-muted-foreground'>
														Qty: {item.quantity ?? 1} × {formatCurrency(item.price ?? 0)}
													</p>
												</div>
											</div>
										))}
									</div>

									{/* Buyer Info */}
									<div className='space-y-1'>
										<p className='text-sm font-semibold'>Buyer Information</p>
										<p className='text-sm'>{order.buyerName}</p>
										{order.shippingAddress && (
											<p className='text-sm text-muted-foreground'>
												{order.shippingAddress.addressLine1},{' '}
												{order.shippingAddress.city}
												{order.shippingAddress.postalCode && ` ${order.shippingAddress.postalCode}`}
											</p>
										)}
									</div>
								</div>

								{/* Status-based Actions */}
								{order.status === 'PENDING' && (
									<div className='flex flex-wrap gap-2 mt-4'>
										<Button
											size='sm'
											onClick={() => handleMarkAsProcessing(order.id)}
										>
											<Package className='h-4 w-4 mr-2' />
											<span className='hidden sm:inline'>Mark as</span>{' '}
											Processing
										</Button>
									</div>
								)}
								{order.status === 'PROCESSING' && (
									<div className='flex flex-wrap gap-2 mt-4'>
										<Button
											size='sm'
											onClick={() => setShowTrackingModal(order.id)}
										>
											<Truck className='h-4 w-4 mr-2' />
											Ship Order
										</Button>
									</div>
								)}
								{order.status === 'SHIPPED' && (
									<div className='flex flex-wrap gap-2 mt-4'>
										<Button
											size='sm'
											onClick={() => handleMarkAsDelivered(order.id)}
											className='bg-green-600 hover:bg-green-700'
										>
											<CheckCircle2 className='h-4 w-4 mr-2' />
											Mark as Delivered
										</Button>
									</div>
								)}
							</div>
						))}
					</>
				)}
			</div>

			{/* Pagination */}
			{orders.length > 0 && pagination && (
				<div className='flex flex-col sm:flex-row items-center justify-between gap-4 pt-4'>
					<div className='flex items-center gap-4'>
						<PageSizeSelector
							pageSize={pageSize}
							onPageSizeChange={handlePageSizeChange}
							options={ITEMS_PER_PAGE_OPTIONS}
						/>
						<PaginationInfo
							currentPage={page}
							pageSize={pageSize}
							totalItems={pagination.totalItems}
						/>
					</div>
					<Pagination
						currentPage={page}
						totalPages={totalPages}
						onPageChange={handlePageChange}
					/>
				</div>
			)}

			{/* Single Order Tracking Modal */}
			{showTrackingModal && (
				<div className='fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50'>
					<div className='bg-card rounded-lg p-6 max-w-md w-full shadow-xl'>
						<h3 className='text-lg font-semibold mb-4'>Add Tracking Number</h3>
						<Input
							placeholder='Enter tracking number'
							value={trackingNumber}
							onChange={e => setTrackingNumber(e.target.value)}
							className='mb-4'
						/>
						<div className='flex gap-3'>
							<Button
								variant='outline'
								onClick={() => {
									setShowTrackingModal(null)
									setTrackingNumber('')
								}}
								className='flex-1'
							>
								Cancel
							</Button>
							<Button
								onClick={() => handleShipOrder(showTrackingModal)}
								className='flex-1'
							>
								Ship Order
							</Button>
						</div>
					</div>
				</div>
			)}

			{/* Bulk Ship Modal */}
			{showBulkShipModal && (
				<div className='fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50'>
					<div className='bg-card rounded-lg p-6 max-w-lg w-full shadow-xl max-h-[80vh] overflow-y-auto'>
						<h3 className='text-lg font-semibold mb-4'>
							Ship {selectedProcessingOrders.length} Order(s)
						</h3>
						<p className='text-sm text-muted-foreground mb-4'>
							Enter tracking numbers for each order:
						</p>

						<div className='space-y-4 mb-6'>
							{selectedProcessingOrders.map(order => (
								<div key={order.id} className='space-y-2'>
									<label className='text-sm font-medium'>
										{order.orderNumber}
									</label>
									<Input
										placeholder='Enter tracking number'
										value={bulkTrackingNumbers[order.id] || ''}
										onChange={e =>
											setBulkTrackingNumbers(prev => ({
												...prev,
												[order.id]: e.target.value,
											}))
										}
									/>
								</div>
							))}
						</div>

						<div className='flex gap-3'>
							<Button
								variant='outline'
								onClick={() => {
									setShowBulkShipModal(false)
									setBulkTrackingNumbers({})
								}}
								className='flex-1'
							>
								Cancel
							</Button>
							<Button onClick={handleBulkShip} className='flex-1'>
								<Truck className='h-4 w-4 mr-2' />
								Ship Orders
							</Button>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

export default OrdersTab

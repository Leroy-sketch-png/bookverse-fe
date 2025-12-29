export type SellerOrder = {
	id: string
	orderNumber: string
	status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
	buyerName: string
	buyerEmail: string
	shippingAddress: {
		street: string
		city: string
		state: string
		zipCode: string
	}
	books: Array<{
		listingId: string
		title: string
		image: string
		quantity: number
		price: number
	}>
	totalPrice: number
	trackingNumber?: string
	shippedAt?: Date
	createdAt: Date
	updatedAt: Date
}

export type SellerOrdersResponse = {
	code: number
	message: string
	result: SellerOrder[]
}

export type UpdateOrderStatusDto = {
	status: 'processing' | 'shipped'
	trackingNumber?: string
}

export type UpdateOrderStatusResponse = {
	code: number
	message: string
	result: SellerOrder
}
// Paginated Orders Types
export type SellerOrdersParams = {
	page?: number
	limit?: number
	search?: string
	status?:
		| 'all'
		| 'pending'
		| 'processing'
		| 'shipped'
		| 'delivered'
		| 'cancelled'
	sortBy?: 'createdAt' | 'totalPrice' | 'orderNumber'
	sortOrder?: 'asc' | 'desc'
	dateRange?: '7d' | '30d' | '3mo' | 'all'
}

export type PaginatedSellerOrdersResponse = {
	code: number
	message: string
	result: {
		orders: SellerOrder[]
		pagination: {
			total: number
			page: number
			limit: number
			has_next: boolean
		}
	}
}

export type OrderStatus =
	| 'pending'
	| 'processing'
	| 'shipped'
	| 'delivered'
	| 'cancelled'

export type Discount =
	| {
			type: 'fixed'
			value: number // ví dụ: 50000 (VND)
	  }
	| {
			type: 'percentage'
			value: number // ví dụ: 10 (%)
	  }

export type Address = {
	fullName: string
	phone: string

	street: string
	ward?: string
	district: string
	city: string

	postalCode?: string
	country: 'VN'

	note?: string
}

export type Order = {
	id: string
	orderNumber: string
	status: OrderStatus

	totalAmount: number // tổng trước giảm giá
	discount?: Discount
	finalAmount: number // tổng sau giảm giá

	currency: 'VND'
	createdAt: Date

	shippingAddress: Address // ✅ ĐÚNG CHỖ

	itemsCount?: number
	paymentStatus?: 'unpaid' | 'paid' | 'refunded'
}

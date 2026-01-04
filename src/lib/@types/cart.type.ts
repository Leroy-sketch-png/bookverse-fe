// Cart types aligned with MSW mock structure
export type ListingPhoto = {
	url: string
	isPrimary: boolean
}

export type CartItemListing = {
	id: number
	bookMetaId: number
	bookTitle: string
	titleOverride?: string | null
	price: number
	condition: string
	quantity: number
	sellerId: number
	sellerName: string
	location: string
	status: string
	photos: ListingPhoto[]
}

export type CartItem = {
	id: number
	listingId: number
	listing: CartItemListing
	quantity: number
	price: number // price at time of adding
}

export type Cart = {
	id: number
	userId: number
	cartItems: CartItem[]
	totalPrice: number
	discount: number
	voucher?: {
		code: string
		discountType: 'PERCENTAGE' | 'FIXED_AMOUNT'
		discountValue: number
	} | null
}

export type AddToCartRequest = {
	listingId: number
	quantity: number
}

export type AddToCartResponse = {
	id: number
	listingId: number
	quantity: number
	addedAt: string
}

export type UpdateCartItemRequest = {
	quantity: number
}

export type CartResponse = {
	code: number
	result: Cart
}

export type AddToCartApiResponse = {
	code: number
	result: Cart // Returns full cart after adding
}

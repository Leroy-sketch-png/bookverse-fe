// Cart types aligned with BE Listing entity naming
export type CartItemListing = {
	id: number
	title: string
	price: number
	finalPrice: number
	stock: number
	coverImageUrl: string
	condition: string
	seller: {
		id: number
		displayName: string
		username: string
	}
}

export type CartItem = {
	id: number
	listing: CartItemListing
	quantity: number
	price: number // price at time of adding
	addedAt: string
}

export type Cart = {
	id: number
	cartItems: CartItem[]
	totalPrice: number
	discount: number
	voucher?: {
		code: string
		discountType: 'PERCENTAGE' | 'FIXED_AMOUNT'
		discountValue: number
	}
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

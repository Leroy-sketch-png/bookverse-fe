export type CartItemProduct = {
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
	id: string
	product: CartItemProduct
	quantity: number
	addedAt: string
}

export type Cart = {
	items: CartItem[]
	subtotal: number
	itemCount: number
}

export type AddToCartRequest = {
	productId: number
	quantity: number
}

export type AddToCartResponse = {
	id: string
	productId: number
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
	result: AddToCartResponse
}

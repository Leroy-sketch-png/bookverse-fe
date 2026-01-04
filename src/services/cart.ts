import { apiEndpoints } from '@/configs/apis'
import {
	AddToCartApiResponse,
	AddToCartRequest,
	Cart,
	CartResponse,
	UpdateCartItemRequest,
} from '@/lib/@types'
import { api } from '@/lib/axios'

export const getCart = async (): Promise<Cart> => {
	const res = await api.get<CartResponse>(apiEndpoints.cart.get)
	return res.data.result
}

export const addToCart = async (data: AddToCartRequest): Promise<AddToCartApiResponse['result']> => {
	const res = await api.post<AddToCartApiResponse>(apiEndpoints.cart.add, data)
	return res.data.result
}

export const updateCartItem = async (
	itemId: string,
	data: UpdateCartItemRequest,
): Promise<void> => {
	await api.patch(apiEndpoints.cart.update(itemId), data)
}

export const removeCartItem = async (itemId: string): Promise<void> => {
	await api.delete(apiEndpoints.cart.remove(itemId))
}

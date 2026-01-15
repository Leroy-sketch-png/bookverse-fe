import { apiEndpoints } from '@/configs/apis'
import {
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

export const addToCart = async (data: AddToCartRequest): Promise<Cart> => {
	const res = await api.post<CartResponse>(apiEndpoints.cart.addItem, data)
	return res.data.result
}

export const updateCartItem = async (
	listingId: number,
	data: UpdateCartItemRequest,
): Promise<Cart> => {
	const res = await api.put<CartResponse>(apiEndpoints.cart.updateItem(listingId), data)
	return res.data.result
}

export const removeCartItem = async (listingId: number): Promise<Cart> => {
	const res = await api.delete<CartResponse>(apiEndpoints.cart.removeItem(listingId))
	return res.data.result
}

export const applyVoucher = async (voucherCode: string): Promise<Cart> => {
	const res = await api.post<CartResponse>(
		`${apiEndpoints.cart.applyVoucher}?voucherCode=${encodeURIComponent(voucherCode)}`
	)
	return res.data.result
}

export const removeVoucher = async (): Promise<Cart> => {
	const res = await api.patch<CartResponse>(apiEndpoints.cart.removeVoucher)
	return res.data.result
}

export interface VoucherInfo {
	id: number
	code: string
	discountType: 'PERCENTAGE' | 'FIXED_AMOUNT'
	discountValue: number
	minOrderValue: number | null
	description: string | null
	validTo: string
}

export const getAvailableVouchers = async (): Promise<VoucherInfo[]> => {
	const res = await api.get<{ result: VoucherInfo[] }>(apiEndpoints.voucher.available)
	return res.data.result
}

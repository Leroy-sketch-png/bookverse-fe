import { api } from '@/lib/axios'
import { apiEndpoints } from '@/configs/apis'
import type {
	SellerRegistrationDto,
	SellerRegistrationResponse,
	BookListingDto,
	BookListingResponse,
	BookListingsResponse,
	SellerOrdersResponse,
	UpdateOrderStatusDto,
	UpdateOrderStatusResponse,
} from '@/lib/types'

export const registerAsSeller = async (
	data: SellerRegistrationDto,
): Promise<SellerRegistrationResponse> => {
	const response = await api.post<SellerRegistrationResponse>(
		apiEndpoints.seller.register,
		data,
	)
	return response.data
}

export const getSellerListings = async (): Promise<BookListingsResponse> => {
	const response = await api.get<BookListingsResponse>(
		apiEndpoints.seller.listings,
	)
	return response.data
}

export const createBookListing = async (
	data: BookListingDto,
): Promise<BookListingResponse> => {
	const formData = new FormData()

	formData.append('title', data.title)
	formData.append('author', data.author)
	if (data.isbn) formData.append('isbn', data.isbn)
	formData.append('publisher', data.publisher)
	formData.append('publishYear', data.publishYear.toString())
	formData.append('category', data.category)
	formData.append('condition', data.condition)
	formData.append('price', data.price.toString())
	formData.append('stock', data.stock.toString())
	formData.append('description', data.description)

	data.images.forEach(image => {
		formData.append('images', image)
	})

	const response = await api.post<BookListingResponse>(
		apiEndpoints.seller.listings,
		formData,
		{
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		},
	)
	return response.data
}

export const getBookListing = async (
	id: string,
): Promise<BookListingResponse> => {
	const response = await api.get<BookListingResponse>(
		apiEndpoints.seller.listing(id),
	)
	return response.data
}

export const updateBookListing = async (
	id: string,
	data: BookListingDto,
): Promise<BookListingResponse> => {
	const formData = new FormData()

	formData.append('title', data.title)
	formData.append('author', data.author)
	if (data.isbn) formData.append('isbn', data.isbn)
	formData.append('publisher', data.publisher)
	formData.append('publishYear', data.publishYear.toString())
	formData.append('category', data.category)
	formData.append('condition', data.condition)
	formData.append('price', data.price.toString())
	formData.append('stock', data.stock.toString())
	formData.append('description', data.description)

	data.images.forEach(image => {
		formData.append('images', image)
	})

	const response = await api.put<BookListingResponse>(
		apiEndpoints.seller.listing(id),
		formData,
		{
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		},
	)
	return response.data
}

export const deleteBookListing = async (
	id: string,
): Promise<{ code: number; message: string }> => {
	const response = await api.delete<{ code: number; message: string }>(
		apiEndpoints.seller.listing(id),
	)
	return response.data
}

export const getSellerOrders = async (): Promise<SellerOrdersResponse> => {
	const response = await api.get<SellerOrdersResponse>(
		apiEndpoints.seller.orders,
	)
	return response.data
}

export const updateOrderStatus = async (
	id: string,
	data: UpdateOrderStatusDto,
): Promise<UpdateOrderStatusResponse> => {
	const response = await api.patch<UpdateOrderStatusResponse>(
		apiEndpoints.seller.order(id),
		data,
	)
	return response.data
}

import { api } from '@/lib/axios'
import { apiEndpoints } from '@/configs/apis'
import { PaginationMeta, Listing } from '@/lib/@types'

/**
 * Paginated on-sale listings response.
 */
export type OnSaleListingsResponse = {
	data: Listing[]
	meta: PaginationMeta
}

/**
 * Fetch listings with active promotions (on sale).
 */
export const getOnSaleListings = async (
	page: number = 1,
	size: number = 12
): Promise<OnSaleListingsResponse> => {
	const response = await api.get<{ result: OnSaleListingsResponse }>(
		apiEndpoints.listings.onSale,
		{ params: { page, size } }
	)
	return response.data.result
}

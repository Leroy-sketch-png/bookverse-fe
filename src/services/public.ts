import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type { PublicStatsResponse } from '@/lib/@types/public.type'

/**
 * Get public platform statistics for homepage.
 * No authentication required.
 */
export const getPublicStats = async (): Promise<PublicStatsResponse> => {
	const { data } = await api.get<PublicStatsResponse>(apiEndpoints.public.stats)
	return data
}

import { useQuery } from '@tanstack/react-query'
import { getPublicStats } from '@/services/public'
import queryKeys from '@/configs/query-keys'

/**
 * Hook to fetch public platform statistics.
 * Ideal for homepage social proof and trust building.
 */
export function usePublicStats() {
	const { data, isLoading, error } = useQuery({
		queryKey: [queryKeys.publicStats],
		queryFn: getPublicStats,
		staleTime: 5 * 60 * 1000, // 5 minutes - matches backend cache
		gcTime: 10 * 60 * 1000, // 10 minutes
	})

	return {
		stats: data?.result,
		isLoading,
		error,
	}
}

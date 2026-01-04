import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/configs/query-keys'
import { getListingById } from '@/services/books'

export function useListing(id: string) {
	return useQuery({
		queryKey: queryKeys.book.detail(id),
		queryFn: () => getListingById(id),
		enabled: !!id,
	})
}

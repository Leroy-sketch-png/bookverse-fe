import { useQuery } from '@tanstack/react-query'
import { getListingsByCategory, ListingItem } from '@/services/listings'

export const useCategoryBooks = (
	categorySlug: string,
	enabled: boolean = true,
) => {
	const { data, isLoading, error } = useQuery({
		queryKey: ['listings', 'category', categorySlug],
		queryFn: () => getListingsByCategory(categorySlug),
		enabled: enabled && !!categorySlug,
	})

	return {
		books: data?.data ?? [] as ListingItem[],
		loading: isLoading,
		error,
	}
}

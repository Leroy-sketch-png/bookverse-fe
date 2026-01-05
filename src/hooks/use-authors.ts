import { queryKeys } from '@/configs/query-keys'
import { getAuthors, searchAuthorsByName } from '@/services/authors'
import { useQuery } from '@tanstack/react-query'

/**
 * Hook to fetch all authors
 */
export function useAuthors(enabled: boolean = true) {
	const { data, isLoading, error } = useQuery({
		queryKey: [queryKeys.authors.all],
		queryFn: getAuthors,
		enabled,
		staleTime: 10 * 60 * 1000, // 10 minutes (authors don't change often)
	})

	return {
		authors: data ?? [],
		loading: isLoading,
		error,
	}
}

/**
 * Hook to search authors by name (with debounce in the component)
 */
export function useSearchAuthors(query: string, enabled: boolean = true) {
	const { data, isLoading, error } = useQuery({
		queryKey: queryKeys.authors.search(query),
		queryFn: () => searchAuthorsByName(query),
		enabled: enabled && query.length >= 2,
		staleTime: 5 * 60 * 1000,
	})

	return {
		authors: data ?? [],
		loading: isLoading,
		error,
	}
}

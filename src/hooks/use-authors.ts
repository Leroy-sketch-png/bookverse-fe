import { queryKeys } from '@/configs/query-keys'
import { getAuthors, getAuthorById, searchAuthorsByName } from '@/services/authors'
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
 * Hook to fetch a single author by ID
 */
export function useAuthor(id: string | number, enabled: boolean = true) {
	const { data, isLoading, error } = useQuery({
		queryKey: queryKeys.authors.detail(String(id)),
		queryFn: () => getAuthorById(String(id)),
		enabled: enabled && !!id,
		staleTime: 10 * 60 * 1000, // 10 minutes
	})

	return {
		author: data,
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

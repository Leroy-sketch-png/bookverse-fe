import {
	getWishlistItems,
	addToWishlist,
	removeFromWishlist,
	checkWishlistStatus,
	getWishlistCount,
	getWishlist,
} from '@/services/wishlist'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { handleAxiosError } from '@/lib/utils'
import { useAuthStore } from '@/store'

// ─────────────────────────────────────────────────────────────────────────────
// Simple Wishlist Hooks (matches WishlistController)
// ─────────────────────────────────────────────────────────────────────────────

export const useWishlistItems = () => {
	const { isLoggedIn } = useAuthStore()
	return useQuery({
		queryKey: ['wishlist', 'items'],
		queryFn: getWishlistItems,
		enabled: isLoggedIn, // P1 #9: Only fetch for authenticated users
		refetchOnMount: true,
		refetchOnWindowFocus: false,
	})
}

export const useWishlistStatus = (listingId: number) => {
	const { isLoggedIn } = useAuthStore()
	return useQuery({
		queryKey: ['wishlist', 'check', listingId],
		queryFn: () => checkWishlistStatus(listingId),
		enabled: listingId > 0 && isLoggedIn, // P1 #9: Prevent 401 for guests
		refetchOnMount: true,
		refetchOnWindowFocus: false,
	})
}

export const useWishlistCount = () => {
	const { isLoggedIn } = useAuthStore()
	return useQuery({
		queryKey: ['wishlist', 'count'],
		queryFn: getWishlistCount,
		enabled: isLoggedIn, // P1 #9: Only fetch for authenticated users
		refetchOnWindowFocus: false,
	})
}

export const useAddToWishlist = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: addToWishlist,
		onSuccess: () => {
			// Invalidate wishlist queries
			queryClient.invalidateQueries({ queryKey: ['wishlist'] })
			toast.success('Added to wishlist')
		},
		onError: (error) => handleAxiosError(error),
	})
}

export const useRemoveFromWishlist = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: removeFromWishlist,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['wishlist'] })
			toast.success('Removed from wishlist')
		},
		onError: (error) => handleAxiosError(error),
	})
}

export const useToggleWishlist = () => {
	const addMutation = useAddToWishlist()
	const removeMutation = useRemoveFromWishlist()

	const toggle = (listingId: number, isCurrentlyInWishlist: boolean) => {
		if (isCurrentlyInWishlist) {
			removeMutation.mutate(listingId)
		} else {
			addMutation.mutate(listingId)
		}
	}

	return {
		toggle,
		isPending: addMutation.isPending || removeMutation.isPending,
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Legacy Collection-based Wishlist (deprecated)
// ─────────────────────────────────────────────────────────────────────────────

export const useWishlist = (userId: number) => {
	return useQuery({
		queryKey: ['wishlist', userId],
		queryFn: getWishlist,
		refetchOnMount: true,
		refetchOnWindowFocus: false,
		enabled: userId > 0,
	})
}

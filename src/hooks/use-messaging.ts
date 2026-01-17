import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/configs/query-keys'
import routes from '@/configs/routes'
import { useAuthStore } from '@/store/authStore'
import {
	getConversations,
	getConversationDetail,
	createConversation,
	sendMessage,
	markConversationAsRead,
	getUnreadCount,
	getMessages,
} from '@/services/messaging'
import type {
	CreateConversationRequest,
	SendMessageRequest,
} from '@/lib/@types/messaging.type'
import { handleAxiosError } from '@/lib/utils'
import { useRouter } from 'next/navigation'

// ─────────────────────────────────────────────────────────────────────────────
// Conversation Hooks
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Get all conversations for the current user
 */
export function useConversations(page: number = 0) {
	const { isLoggedIn } = useAuthStore()
	
	return useQuery({
		queryKey: queryKeys.conversations.list(page),
		queryFn: () => getConversations(page),
		enabled: isLoggedIn, // Only fetch when authenticated
		refetchInterval: 30000, // Refresh every 30 seconds
	})
}

/**
 * Get conversation detail with messages
 */
export function useConversationDetail(
	id: number | null,
	options?: { enabled?: boolean }
) {
	const isEnabled = options?.enabled !== undefined ? options.enabled : !!id
	
	return useQuery({
		queryKey: queryKeys.conversations.detail(id || 0),
		queryFn: () => getConversationDetail(id!),
		enabled: isEnabled && !!id,
		refetchInterval: 10000, // Refresh every 10 seconds for active conversations
	})
}

/**
 * Get unread message count (only when authenticated)
 */
export function useUnreadCount() {
	const { isLoggedIn } = useAuthStore()
	
	return useQuery({
		queryKey: queryKeys.conversations.unreadCount,
		queryFn: getUnreadCount,
		enabled: isLoggedIn, // Only fetch when logged in
		refetchInterval: isLoggedIn ? 60000 : false, // Refresh every minute if logged in
	})
}

/**
 * Get paginated messages for a conversation
 */
export function useMessages(conversationId: number | null, page: number = 0) {
	return useQuery({
		queryKey: queryKeys.conversations.messages(conversationId || 0, page),
		queryFn: () => getMessages(conversationId!, page),
		enabled: !!conversationId,
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Mutation Hooks
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Create or get existing conversation
 */
export function useCreateConversation() {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (request: CreateConversationRequest) =>
			createConversation(request),
		onSuccess: (conversation) => {
			// Navigate to the conversation
			router.push(routes.messages.detail(conversation.id))
			// Invalidate conversations list
			queryClient.invalidateQueries({ queryKey: queryKeys.conversations.all })
		},
		onError: (error) => handleAxiosError(error),
	})
}

/**
 * Send a message in a conversation
 */
export function useSendMessage(conversationId: number) {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (request: SendMessageRequest) =>
			sendMessage(conversationId, request),
		onSuccess: () => {
			// Invalidate conversation detail to refresh messages
			queryClient.invalidateQueries({
				queryKey: queryKeys.conversations.detail(conversationId),
			})
			// Invalidate conversations list to update last message preview
			queryClient.invalidateQueries({ queryKey: queryKeys.conversations.all })
		},
		onError: (error) => handleAxiosError(error),
	})
}

/**
 * Mark conversation as read
 */
export function useMarkAsRead() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (conversationId: number) =>
			markConversationAsRead(conversationId),
		onSuccess: (_, conversationId) => {
			// Invalidate unread count
			queryClient.invalidateQueries({
				queryKey: queryKeys.conversations.unreadCount,
			})
			// Invalidate specific conversation
			queryClient.invalidateQueries({
				queryKey: queryKeys.conversations.detail(conversationId),
			})
			// Invalidate conversations list
			queryClient.invalidateQueries({ queryKey: queryKeys.conversations.all })
		},
		onError: () => {
			// Silent fail for mark as read
		},
	})
}

/**
 * Contact a seller - creates conversation and navigates to it
 */
export function useContactSeller() {
	const createConversation = useCreateConversation()

	return {
		...createConversation,
		contactSeller: (sellerId: number, listingId?: number, message?: string) => {
			createConversation.mutate({
				sellerId,
				listingId,
				initialMessage: message,
			})
		},
	}
}

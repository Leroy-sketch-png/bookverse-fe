import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type {
	ConversationsResponse,
	ConversationResponse,
	ConversationDetailResponse,
	MessagesResponse,
	MessageResponseWrapper,
	UnreadCountResponse,
	CreateConversationRequest,
	SendMessageRequest,
	ConversationSummary,
	ConversationDetail,
	Message,
} from '@/lib/@types/messaging.type'

// ─────────────────────────────────────────────────────────────────────────────
// Conversation Operations
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Get all conversations for the current user
 */
export const getConversations = async (
	page: number = 0,
	size: number = 20
): Promise<ConversationsResponse['result']> => {
	const { data } = await api.get<ConversationsResponse>(
		apiEndpoints.conversations.list,
		{ params: { page, size } }
	)
	return data.result
}

/**
 * Create or get an existing conversation with a seller
 */
export const createConversation = async (
	request: CreateConversationRequest
): Promise<ConversationSummary> => {
	const { data } = await api.post<ConversationResponse>(
		apiEndpoints.conversations.create,
		request
	)
	return data.result
}

/**
 * Get conversation detail with messages
 */
export const getConversationDetail = async (
	id: number,
	messageLimit: number = 50
): Promise<ConversationDetail> => {
	const { data } = await api.get<ConversationDetailResponse>(
		apiEndpoints.conversations.get(id),
		{ params: { messageLimit } }
	)
	return data.result
}

/**
 * Mark all messages in a conversation as read
 */
export const markConversationAsRead = async (id: number): Promise<void> => {
	await api.post(apiEndpoints.conversations.markRead(id))
}

/**
 * Get total unread message count across all conversations
 */
export const getUnreadCount = async (): Promise<number> => {
	const { data } = await api.get<UnreadCountResponse>(
		apiEndpoints.conversations.unreadCount
	)
	return data.result.count
}

// ─────────────────────────────────────────────────────────────────────────────
// Message Operations
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Get messages for a conversation (paginated)
 */
export const getMessages = async (
	conversationId: number,
	page: number = 0,
	size: number = 50
): Promise<MessagesResponse['result']> => {
	const { data } = await api.get<MessagesResponse>(
		apiEndpoints.conversations.messages(conversationId),
		{ params: { page, size } }
	)
	return data.result
}

/**
 * Send a message in a conversation
 */
export const sendMessage = async (
	conversationId: number,
	request: SendMessageRequest
): Promise<Message> => {
	const { data } = await api.post<MessageResponseWrapper>(
		apiEndpoints.conversations.sendMessage(conversationId),
		request
	)
	return data.result
}

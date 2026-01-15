/**
 * Messaging types aligned with Vision 2.0 (vision/features/messaging.md)
 * Real-time buyer-seller messaging system
 */

// ─────────────────────────────────────────────────────────────────────────
// Core Types
// ─────────────────────────────────────────────────────────────────────────

export type MessageType = 'TEXT' | 'LISTING_SHARE' | 'ORDER_UPDATE' | 'SYSTEM'

export interface ParticipantInfo {
	id: number
	name: string
	avatar: string | null
	isPro: boolean
}

export interface ConversationListingPreview {
	id: number
	title: string
	thumbnail: string | null
	price: number
}

export interface OrderPreview {
	id: number
	orderNumber: string
	status: string
}

export interface LastMessageInfo {
	preview: string
	sentAt: string
	isFromMe: boolean
}

// ─────────────────────────────────────────────────────────────────────────
// Conversation Types
// ─────────────────────────────────────────────────────────────────────────

export interface ConversationSummary {
	id: number
	otherParty: ParticipantInfo
	listing: ConversationListingPreview | null
	lastMessage: LastMessageInfo | null
	unreadCount: number
	createdAt: string
	updatedAt: string
}

export interface ConversationDetail extends Omit<ConversationSummary, 'lastMessage' | 'updatedAt'> {
	order: OrderPreview | null
	messages: Message[]
	hasMoreMessages: boolean
}

// ─────────────────────────────────────────────────────────────────────────
// Message Types
// ─────────────────────────────────────────────────────────────────────────

export interface SenderInfo {
	id: number
	name: string
	avatar: string | null
}

export interface SharedListingInfo {
	id: number
	title: string
	thumbnail: string | null
	price: number
}

export interface Message {
	id: number
	conversationId: number
	sender: SenderInfo
	message: string
	type: MessageType
	relatedId: number | null
	sharedListing: SharedListingInfo | null
	isFromMe: boolean
	readAt: string | null
	createdAt: string
}

// ─────────────────────────────────────────────────────────────────────────
// Request Types
// ─────────────────────────────────────────────────────────────────────────

export interface CreateConversationRequest {
	sellerId: number
	listingId?: number
	initialMessage?: string
}

export interface SendMessageRequest {
	message: string
	type?: MessageType
	relatedId?: number
}

// ─────────────────────────────────────────────────────────────────────────
// Response Types (API wrappers)
// ─────────────────────────────────────────────────────────────────────────

export interface ConversationsResponse {
	code: number
	result: {
		content: ConversationSummary[]
		totalElements: number
		totalPages: number
		number: number
		size: number
		first: boolean
		last: boolean
	}
}

export interface ConversationResponse {
	code: number
	result: ConversationSummary
}

export interface ConversationDetailResponse {
	code: number
	result: ConversationDetail
}

export interface MessagesResponse {
	code: number
	result: {
		content: Message[]
		totalElements: number
		totalPages: number
		number: number
		size: number
		first: boolean
		last: boolean
	}
}

export interface MessageResponseWrapper {
	code: number
	result: Message
}

export interface UnreadCountResponse {
	code: number
	result: {
		count: number
	}
}

// ─────────────────────────────────────────────────────────────────────────
// WebSocket Types
// ─────────────────────────────────────────────────────────────────────────

export interface WebSocketMessage {
	conversationId: number
	message: Message
}

export interface TypingIndicator {
	conversationId: number
	userId: number
	username: string
	isTyping: boolean
}

/**
 * WebSocket Hook for Real-Time Messaging
 * Uses STOMP over SockJS for reliable browser communication
 */

import { useEffect, useRef, useCallback, useState } from 'react'
import { Client, IMessage } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import { useAuthStore } from '@/store/authStore'
import { useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/configs/query-keys'
import { storage } from '@/lib/storage'
import type { Message, TypingIndicator } from '@/lib/@types/messaging.type'

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:8080/ws'
const isDev = process.env.NODE_ENV === 'development'

// Debug logging - only in development
const wsLog = (...args: unknown[]) => {
	if (isDev) console.log('[WebSocket]', ...args)
}

interface UseWebSocketOptions {
	conversationId?: number
	onMessage?: (message: Message) => void
	onTyping?: (indicator: TypingIndicator) => void
	onError?: (error: Error) => void
}

interface UseWebSocketReturn {
	isConnected: boolean
	sendMessage: (message: string, type?: string) => void
	sendTypingIndicator: (isTyping: boolean) => void
	connect: () => void
	disconnect: () => void
}

export function useWebSocket(options: UseWebSocketOptions = {}): UseWebSocketReturn {
	const { conversationId, onMessage, onTyping, onError } = options
	const { isLoggedIn } = useAuthStore()
	const queryClient = useQueryClient()
	
	const clientRef = useRef<Client | null>(null)
	const [isConnected, setIsConnected] = useState(false)
	const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null)
	const reconnectAttempts = useRef(0)
	const maxReconnectAttempts = 5

	/**
	 * Create and configure STOMP client
	 */
	const createClient = useCallback(() => {
		// Use storage abstraction for consistency and SSR-safety
		const token = storage.getAccessToken()
		
		if (!isLoggedIn || !token) {
			return null
		}

		const client = new Client({
			webSocketFactory: () => new SockJS(WS_URL),
			connectHeaders: {
				Authorization: `Bearer ${token}`,
			},
			debug: (str) => {
				if (isDev) {
					console.log('[STOMP]', str)
				}
			},
			reconnectDelay: 5000,
			heartbeatIncoming: 4000,
			heartbeatOutgoing: 4000,
		})

		client.onConnect = () => {
			wsLog('Connected')
			setIsConnected(true)
			reconnectAttempts.current = 0

			// Subscribe to conversation-specific messages if conversationId provided
			if (conversationId) {
				// Subscribe to messages
				client.subscribe(`/topic/conversation/${conversationId}`, (frame: IMessage) => {
					try {
						const message: Message = JSON.parse(frame.body)
						onMessage?.(message)
						
						// Invalidate queries to refresh data
						queryClient.invalidateQueries({ 
							queryKey: queryKeys.conversations.detail(conversationId) 
						})
					} catch (e) {
						console.error('[WebSocket] Failed to parse message:', e)
					}
				})

				// Subscribe to typing indicators
				client.subscribe(`/topic/conversation/${conversationId}/typing`, (frame: IMessage) => {
					try {
						const indicator: TypingIndicator = JSON.parse(frame.body)
						onTyping?.(indicator)
					} catch (e) {
						console.error('[WebSocket] Failed to parse typing indicator:', e)
					}
				})
			}

			// Subscribe to user-specific notifications (unread updates)
			client.subscribe('/user/queue/notifications', () => {
				try {
					// Invalidate unread count when notification received
					queryClient.invalidateQueries({ 
						queryKey: queryKeys.conversations.unreadCount 
					})
				} catch (e) {
					console.error('[WebSocket] Failed to parse notification:', e)
				}
			})

			// Subscribe to error queue
			client.subscribe('/user/queue/errors', (frame: IMessage) => {
				try {
					const error = JSON.parse(frame.body)
					console.error('[WebSocket] Server error:', error)
					onError?.(new Error(error.message || 'WebSocket error'))
				} catch (e) {
					console.error('[WebSocket] Failed to parse error:', e)
				}
			})
		}

		client.onStompError = (frame) => {
			console.error('[WebSocket] STOMP error:', frame.headers?.message || 'Unknown error')
			onError?.(new Error(frame.headers?.message || 'STOMP error'))
		}

		client.onWebSocketError = (event) => {
			console.error('[WebSocket] WebSocket error:', event)
			onError?.(new Error('WebSocket connection error'))
		}

		client.onDisconnect = () => {
			wsLog('Disconnected')
			setIsConnected(false)
			
			// Attempt reconnection
			if (reconnectAttempts.current < maxReconnectAttempts) {
				reconnectAttempts.current++
				const delay = Math.min(1000 * Math.pow(2, reconnectAttempts.current), 30000)
				wsLog(`Reconnecting in ${delay}ms (attempt ${reconnectAttempts.current})`)
				
				reconnectTimeoutRef.current = setTimeout(() => {
					if (clientRef.current && !clientRef.current.connected) {
						clientRef.current.activate()
					}
				}, delay)
			}
		}

		return client
	}, [isLoggedIn, conversationId, onMessage, onTyping, onError, queryClient])

	/**
	 * Connect to WebSocket server
	 */
	const connect = useCallback(() => {
		if (clientRef.current?.connected) {
			return
		}

		const client = createClient()
		if (client) {
			clientRef.current = client
			client.activate()
		}
	}, [createClient])

	/**
	 * Disconnect from WebSocket server
	 */
	const disconnect = useCallback(() => {
		if (reconnectTimeoutRef.current) {
			clearTimeout(reconnectTimeoutRef.current)
		}
		
		if (clientRef.current) {
			clientRef.current.deactivate()
			clientRef.current = null
			setIsConnected(false)
		}
	}, [])

	/**
	 * Send a message via WebSocket
	 */
	const sendMessage = useCallback((message: string, type: string = 'TEXT') => {
		if (!clientRef.current?.connected || !conversationId) {
			console.warn('[WebSocket] Cannot send message: not connected')
			return
		}

		clientRef.current.publish({
			destination: `/app/chat/${conversationId}`,
			body: JSON.stringify({
				message,
				type,
			}),
		})
	}, [conversationId])

	/**
	 * Send typing indicator
	 */
	const sendTypingIndicator = useCallback((isTyping: boolean) => {
		if (!clientRef.current?.connected || !conversationId) {
			return
		}

		clientRef.current.publish({
			destination: `/app/typing/${conversationId}`,
			body: JSON.stringify({
				isTyping,
			}),
		})
	}, [conversationId])

	// Auto-connect when component mounts (if authenticated)
	useEffect(() => {
		if (isLoggedIn) {
			connect()
		}

		return () => {
			disconnect()
		}
	}, [isLoggedIn, connect, disconnect])

	// Reconnect when conversation changes
	useEffect(() => {
		if (conversationId && isLoggedIn) {
			// Disconnect and reconnect to subscribe to new conversation
			disconnect()
			connect()
		}
	}, [conversationId]) // eslint-disable-line react-hooks/exhaustive-deps

	return {
		isConnected,
		sendMessage,
		sendTypingIndicator,
		connect,
		disconnect,
	}
}

/**
 * Global WebSocket hook for app-wide notifications (unread count, etc.)
 * Use this in layout or provider, not per-page
 */
export function useGlobalWebSocket() {
	const queryClient = useQueryClient()
	
	return useWebSocket({
		onMessage: () => {
			// Refresh conversations list when any message arrives
			queryClient.invalidateQueries({ queryKey: queryKeys.conversations.all })
			queryClient.invalidateQueries({ queryKey: queryKeys.conversations.unreadCount })
		},
	})
}

/**
 * WebSocket Hook for Real-Time Messaging
 * Uses STOMP over SockJS for reliable browser communication
 * 
 * ARCHITECTURE:
 * - Single connection per conversation (not per render)
 * - Uses intentionalDisconnect flag to prevent reconnection loops
 * - Callbacks stored in refs to prevent dependency churn
 * - Clean lifecycle: mount → connect, unmount → disconnect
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
	
	// CRITICAL: Flag to prevent reconnection after intentional disconnect
	const intentionalDisconnectRef = useRef(false)
	
	// Store callbacks in refs to avoid dependency issues
	const onMessageRef = useRef(onMessage)
	const onTypingRef = useRef(onTyping)
	const onErrorRef = useRef(onError)
	
	// Keep refs updated
	useEffect(() => {
		onMessageRef.current = onMessage
		onTypingRef.current = onTyping
		onErrorRef.current = onError
	}, [onMessage, onTyping, onError])

	/**
	 * Create and configure STOMP client
	 */
	const createClient = useCallback((convId?: number) => {
		const token = storage.getAccessToken()
		
		if (!token) {
			wsLog('No token available, skipping connection')
			return null
		}

		wsLog('Creating STOMP client for conversation:', convId)
		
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
			reconnectDelay: 0, // We handle reconnection manually
			heartbeatIncoming: 4000,
			heartbeatOutgoing: 4000,
		})

		client.onConnect = () => {
			wsLog('Connected successfully')
			setIsConnected(true)
			reconnectAttempts.current = 0
			intentionalDisconnectRef.current = false

			// Subscribe to conversation-specific messages if conversationId provided
			if (convId) {
				// Subscribe to messages
				client.subscribe(`/topic/conversation/${convId}`, (frame: IMessage) => {
					try {
						const message: Message = JSON.parse(frame.body)
						onMessageRef.current?.(message)
						
						// Invalidate queries to refresh data
						queryClient.invalidateQueries({ 
							queryKey: queryKeys.conversations.detail(convId) 
						})
					} catch (e) {
						console.error('[WebSocket] Failed to parse message:', e)
					}
				})

				// Subscribe to typing indicators
				client.subscribe(`/topic/conversation/${convId}/typing`, (frame: IMessage) => {
					try {
						const indicator: TypingIndicator = JSON.parse(frame.body)
						onTypingRef.current?.(indicator)
					} catch (e) {
						console.error('[WebSocket] Failed to parse typing indicator:', e)
					}
				})
			}

			// Subscribe to user-specific notifications (unread updates)
			client.subscribe('/user/queue/notifications', () => {
				try {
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
					onErrorRef.current?.(new Error(error.message || 'WebSocket error'))
				} catch (e) {
					console.error('[WebSocket] Failed to parse error:', e)
				}
			})
		}

		client.onStompError = (frame) => {
			console.error('[WebSocket] STOMP error:', frame.headers?.message || 'Unknown error')
			onErrorRef.current?.(new Error(frame.headers?.message || 'STOMP error'))
		}

		client.onWebSocketError = (event) => {
			console.error('[WebSocket] WebSocket error:', event)
			onErrorRef.current?.(new Error('WebSocket connection error'))
		}

		client.onDisconnect = () => {
			wsLog('Disconnected, intentional:', intentionalDisconnectRef.current)
			setIsConnected(false)
			
			// CRITICAL: Only attempt reconnection if NOT intentional
			if (!intentionalDisconnectRef.current && reconnectAttempts.current < maxReconnectAttempts) {
				reconnectAttempts.current++
				const delay = Math.min(2000 * Math.pow(2, reconnectAttempts.current), 30000)
				wsLog(`Network disconnect - reconnecting in ${delay}ms (attempt ${reconnectAttempts.current})`)
				
				reconnectTimeoutRef.current = setTimeout(() => {
					if (clientRef.current && !clientRef.current.connected && !intentionalDisconnectRef.current) {
						wsLog('Attempting reconnection...')
						clientRef.current.activate()
					}
				}, delay)
			}
		}

		return client
	}, [queryClient])

	/**
	 * Connect to WebSocket server
	 */
	const connect = useCallback(() => {
		// Prevent duplicate connections
		if (clientRef.current?.connected) {
			wsLog('Already connected, skipping')
			return
		}
		
		// Clear any pending reconnection
		if (reconnectTimeoutRef.current) {
			clearTimeout(reconnectTimeoutRef.current)
			reconnectTimeoutRef.current = null
		}
		
		intentionalDisconnectRef.current = false
		reconnectAttempts.current = 0

		const client = createClient(conversationId)
		if (client) {
			clientRef.current = client
			client.activate()
		}
	}, [createClient, conversationId])

	/**
	 * Disconnect from WebSocket server (intentional)
	 */
	const disconnect = useCallback(() => {
		wsLog('Intentional disconnect requested')
		
		// CRITICAL: Set flag BEFORE deactivating to prevent reconnection
		intentionalDisconnectRef.current = true
		
		// Clear any pending reconnection
		if (reconnectTimeoutRef.current) {
			clearTimeout(reconnectTimeoutRef.current)
			reconnectTimeoutRef.current = null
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
			console.warn('[WebSocket] Cannot send message: not connected or no conversation')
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

	// SINGLE useEffect for lifecycle management
	// Connects when: isLoggedIn AND conversationId is set
	// Disconnects when: component unmounts OR conversationId changes OR logout
	useEffect(() => {
		if (!isLoggedIn) {
			wsLog('Not logged in, skipping WebSocket connection')
			return
		}
		
		// Only connect if we have a conversation to subscribe to
		// (or this is the global hook with no conversationId)
		wsLog('Mounting WebSocket for conversation:', conversationId)
		connect()

		// Cleanup on unmount or when deps change
		return () => {
			wsLog('Unmounting WebSocket, disconnecting...')
			disconnect()
		}
	}, [isLoggedIn, conversationId]) // eslint-disable-line react-hooks/exhaustive-deps
	// Note: connect/disconnect are excluded intentionally - they would cause loops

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

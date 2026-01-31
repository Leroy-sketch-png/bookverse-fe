'use client'

import { use, useRef, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { format, isToday, isYesterday } from 'date-fns'
import {
	ArrowLeft,
	Send,
	Loader2,
	Package,
	MoreVertical,
	User,
	CheckCheck,
	Check,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import {
	useConversationDetail,
	useSendMessage,
	useMarkAsRead,
} from '@/hooks/use-messaging'
import { useWebSocket } from '@/hooks/use-websocket'
import { useAuthStore, useUserStore } from '@/store'
import routes from '@/configs/routes'
import { formatCurrency } from '@/lib/utils'
import type { Message, ConversationDetail } from '@/lib/@types/messaging.type'

interface ConversationPageProps {
	params: Promise<{ id: string }>
}

export default function ConversationPage({ params }: ConversationPageProps) {
	const router = useRouter()
	const { id } = use(params)
	const conversationId = parseInt(id, 10)
	const isValidId = !isNaN(conversationId) && conversationId > 0
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const messagesEndRef = useRef<HTMLDivElement>(null)
	const inputRef = useRef<HTMLInputElement>(null)

	const [messageText, setMessageText] = useState('')
	const [isOtherTyping, setIsOtherTyping] = useState(false)
	const hasMarkedAsRead = useRef(false)
	const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)
	
	const { data: conversation, isLoading, error } = useConversationDetail(
		isValidId ? conversationId : 0,
		{ enabled: isValidId }
	)
	const sendMessageMutation = useSendMessage(conversationId)
	const { mutate: markAsReadMutate } = useMarkAsRead()

	// WebSocket for real-time messaging
	const { isConnected, sendTypingIndicator } = useWebSocket({
		conversationId: isValidId ? conversationId : undefined,
		onMessage: () => {
			// Message will be added via query invalidation
			// Scroll to bottom on new message - use block: 'end' to scroll within container
			setTimeout(() => {
				messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
			}, 100)
		},
		onTyping: (indicator) => {
			// Show typing indicator from other user
			if (indicator.userId !== parseInt(localStorage.getItem('userId') || '0', 10)) {
				setIsOtherTyping(indicator.isTyping)
				// Auto-hide after 3 seconds
				if (indicator.isTyping) {
					if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
					typingTimeoutRef.current = setTimeout(() => setIsOtherTyping(false), 3000)
				}
			}
		},
	})

	// Auth guard
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	// Mark as read when opening - only once
	useEffect(() => {
		if (conversation && conversation.unreadCount > 0 && !hasMarkedAsRead.current) {
			hasMarkedAsRead.current = true
			markAsReadMutate(conversationId)
		}
	}, [conversation, conversationId, markAsReadMutate])

	// Track if this is the initial render to use instant scroll
	const isInitialScroll = useRef(true)

	// Scroll to bottom on new messages
	useEffect(() => {
		if (!conversation?.messages) return
		
		// Use instant scroll on first render, smooth scroll for new messages
		const behavior = isInitialScroll.current ? 'instant' : 'smooth'
		messagesEndRef.current?.scrollIntoView({ behavior, block: 'end' })
		isInitialScroll.current = false
	}, [conversation?.messages])

	// Focus input on mount
	useEffect(() => {
		inputRef.current?.focus()
	}, [])

	// Cleanup typing timeout on unmount
	useEffect(() => {
		return () => {
			if (typingTimeoutRef.current) {
				clearTimeout(typingTimeoutRef.current)
			}
		}
	}, [])

	// Handle typing indicator debounce
	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setMessageText(e.target.value)
		// Send typing indicator via WebSocket
		if (isConnected && e.target.value.length > 0) {
			sendTypingIndicator(true)
		}
	}

	const handleSend = () => {
		if (!messageText.trim() || sendMessageMutation.isPending) return

		// Stop typing indicator
		sendTypingIndicator(false)

		// Send via REST API (WebSocket broadcast happens on backend)
		sendMessageMutation.mutate(
			{ message: messageText.trim() },
			{
				onSuccess: () => {
					setMessageText('')
					inputRef.current?.focus()
				},
			}
		)
	}

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault()
			handleSend()
		}
	}

	if (!hasHydrated || !isLoggedIn) {
		return <ConversationSkeleton />
	}

	// Handle invalid conversation ID (NaN, negative, non-integer)
	if (!isValidId) {
		return (
			<div className="container mx-auto max-w-3xl px-4 py-6">
				<Card className="border-destructive">
					<CardContent className="py-8 text-center">
						<p className="text-destructive">Invalid conversation ID</p>
						<Button
							variant="outline"
							className="mt-4"
							onClick={() => router.push(routes.messages.inbox)}
						>
							Back to Inbox
						</Button>
					</CardContent>
				</Card>
			</div>
		)
	}

	if (isLoading) {
		return <ConversationSkeleton />
	}

	if (error || !conversation) {
		return (
			<div className="container mx-auto max-w-3xl px-4 py-6">
				<Card className="border-destructive">
					<CardContent className="py-8 text-center">
						<p className="text-destructive">Failed to load conversation</p>
						<Button
							variant="outline"
							className="mt-4"
							onClick={() => router.push(routes.messages.inbox)}
						>
							Back to Messages
						</Button>
					</CardContent>
				</Card>
			</div>
		)
	}

	return (
		<div className="flex h-[calc(100vh-4rem)] flex-col">
			{/* Header */}
			<ConversationHeader
				conversation={conversation}
				onBack={() => router.push(routes.messages.inbox)}
			/>

			{/* Listing Context Card */}
			{conversation.listing && (
				<div className="border-b bg-muted/30 px-4 py-2">
					<Link
						href={routes.listings.detail(conversation.listing.id)}
						className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted"
					>
						{conversation.listing.thumbnail && (
							<div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-md">
								<Image
									src={conversation.listing.thumbnail}
									alt={conversation.listing.title}
									width={48}
									height={48}
									className="h-full w-full object-cover"
								/>
							</div>
						)}
						<div className="flex-1 overflow-hidden">
							<p className="truncate text-sm font-medium">
								{conversation.listing.title}
							</p>
							<p className="text-sm font-semibold text-primary">
								{formatCurrency(conversation.listing.price)}
							</p>
						</div>
						<Package className="h-5 w-5 text-muted-foreground" />
					</Link>
				</div>
			)}

			{/* Messages area - scroll to bottom on load/new messages */}
			<div className="flex-1 overflow-y-auto p-4">
				<div className="mx-auto max-w-3xl w-full space-y-4">
					{conversation.messages.map((message, index) => (
						<MessageBubble
							key={message.id}
							message={message}
							showAvatar={
								index === 0 ||
								conversation.messages[index - 1].sender.id !== message.sender.id
							}
						/>
					))}
					<div ref={messagesEndRef} />
				</div>
			</div>

			{/* Typing Indicator */}
			{isOtherTyping && (
				<div className="border-t bg-muted/30 px-4 py-2">
					<div className="mx-auto max-w-3xl">
						<span className="text-sm text-muted-foreground italic">
							{conversation?.otherParty.name} is typing...
						</span>
					</div>
				</div>
			)}

			{/* Message Input */}
			<div className="border-t bg-background p-4">
				{/* Connection status indicator */}
				{!isConnected && (
					<div className="mx-auto mb-2 max-w-3xl text-center text-xs text-muted-foreground">
						Connecting to real-time messaging...
					</div>
				)}
				<div className="mx-auto flex max-w-3xl gap-2">
					<Input
						ref={inputRef}
						value={messageText}
						onChange={handleInputChange}
						onKeyDown={handleKeyDown}
						placeholder="Type a message..."
						disabled={sendMessageMutation.isPending}
						className="flex-1"
					/>
					<Button
						onClick={handleSend}
						disabled={!messageText.trim() || sendMessageMutation.isPending}
						size="icon"
						aria-label="Send message"
					>
						{sendMessageMutation.isPending ? (
							<Loader2 className="h-4 w-4 animate-spin" />
						) : (
							<Send className="h-4 w-4" />
						)}
					</Button>
				</div>
			</div>
		</div>
	)
}

// ─────────────────────────────────────────────────────────────────────────────
// Conversation Header
// ─────────────────────────────────────────────────────────────────────────────

interface ConversationHeaderProps {
	conversation: ConversationDetail
	onBack: () => void
}

function ConversationHeader({ conversation, onBack }: ConversationHeaderProps) {
	const { otherParty } = conversation

	return (
		<div className="flex items-center gap-3 border-b bg-background px-4 py-3">
			<Button variant="ghost" size="icon" onClick={onBack} aria-label="Go back to inbox">
				<ArrowLeft className="h-5 w-5" />
			</Button>

			<Avatar className="h-10 w-10">
				<AvatarImage src={otherParty.avatar || undefined} />
				<AvatarFallback>
					<User className="h-5 w-5" />
				</AvatarFallback>
			</Avatar>

			<div className="flex-1 overflow-hidden">
				<div className="flex items-center gap-2">
					<span className="font-medium">{otherParty.name}</span>
					{otherParty.isPro && (
						<Badge variant="secondary" className="text-xs">PRO</Badge>
					)}
				</div>
				{conversation.order && (
					<p className="text-xs text-muted-foreground">
						Order #{conversation.order.orderNumber}
					</p>
				)}
			</div>

			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button variant="ghost" size="icon">
						<MoreVertical className="h-5 w-5" />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end">
					{conversation.listing && (
						<DropdownMenuItem asChild>
							<Link href={routes.listings.detail(conversation.listing.id)}>
								<Package className="mr-2 h-4 w-4" />
								View Listing
							</Link>
						</DropdownMenuItem>
					)}
					{conversation.order && (
						<DropdownMenuItem asChild>
							<Link href={`/home/orders/${conversation.order.id}`}>
								<Package className="mr-2 h-4 w-4" />
								View Order
							</Link>
						</DropdownMenuItem>
					)}
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	)
}

// ─────────────────────────────────────────────────────────────────────────────
// Message Bubble
// ─────────────────────────────────────────────────────────────────────────────

interface MessageBubbleProps {
	message: Message
	showAvatar: boolean
}

function MessageBubble({ message, showAvatar }: MessageBubbleProps) {
	const { user } = useUserStore()
	
	// Calculate isFromMe locally from sender.id
	// WebSocket broadcasts don't include isFromMe (neutral payload for all clients)
	const isFromMe = message.sender.id === user?.id

	const formatTime = (dateString: string) => {
		const date = new Date(dateString)
		if (isToday(date)) {
			return format(date, 'h:mm a')
		} else if (isYesterday(date)) {
			return `Yesterday ${format(date, 'h:mm a')}`
		}
		return format(date, 'MMM d, h:mm a')
	}

	return (
		<div className={`flex gap-2 ${isFromMe ? 'flex-row-reverse' : ''}`}>
			{/* Avatar */}
			{showAvatar && !isFromMe ? (
				<Avatar className="h-8 w-8 flex-shrink-0">
					<AvatarImage src={message.sender.avatar || undefined} />
					<AvatarFallback>
						<User className="h-4 w-4" />
					</AvatarFallback>
				</Avatar>
			) : (
				<div className="w-8" />
			)}

			{/* Message */}
			<div className={`flex flex-col max-w-[70%] ${isFromMe ? 'items-end' : 'items-start'}`}>
				{/* Shared listing */}
				{message.sharedListing && (
					<Link
						href={routes.listings.detail(message.sharedListing.id)}
						className="mb-2 block overflow-hidden rounded-lg border bg-card shadow-sm transition-shadow hover:shadow-md"
					>
						<div className="flex gap-3 p-3">
							{message.sharedListing.thumbnail && (
								<div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded">
									<Image
										src={message.sharedListing.thumbnail}
										alt={message.sharedListing.title}
										width={64}
										height={64}
										className="h-full w-full object-cover"
									/>
								</div>
							)}
							<div className="flex-1 overflow-hidden">
								<p className="truncate text-sm font-medium">
									{message.sharedListing.title}
								</p>
								<p className="text-sm font-semibold text-primary">
									{formatCurrency(message.sharedListing.price)}
								</p>
							</div>
						</div>
					</Link>
				)}

				{/* Text bubble */}
				<div
					className={`rounded-2xl px-4 py-2 ${
						isFromMe
							? 'bg-primary text-primary-foreground rounded-br-md'
							: 'bg-muted rounded-bl-md'
					}`}
				>
					<p className="whitespace-pre-wrap break-words">{message.message}</p>
				</div>

				{/* Timestamp and read receipt */}
				<div
					className={`mt-1 flex items-center gap-1 text-xs text-muted-foreground ${
						isFromMe ? 'justify-end' : ''
					}`}
				>
					<span>{formatTime(message.createdAt)}</span>
					{isFromMe && (
						message.readAt ? (
							<CheckCheck className="h-3 w-3 text-blue-500" />
						) : (
							<Check className="h-3 w-3" />
						)
					)}
				</div>
			</div>
		</div>
	)
}

// ─────────────────────────────────────────────────────────────────────────────
// Skeleton
// ─────────────────────────────────────────────────────────────────────────────

function ConversationSkeleton() {
	return (
		<div className="flex h-[calc(100vh-4rem)] flex-col">
			{/* Header skeleton */}
			<div className="flex items-center gap-3 border-b px-4 py-3">
				<Skeleton className="h-9 w-9 rounded-md" />
				<Skeleton className="h-10 w-10 rounded-full" />
				<div className="flex-1 space-y-2">
					<Skeleton className="h-4 w-32" />
					<Skeleton className="h-3 w-24" />
				</div>
			</div>

			{/* Messages skeleton */}
			<div className="flex-1 overflow-y-auto p-4">
				<div className="mx-auto max-w-3xl space-y-4">
					{[...Array(5)].map((_, i) => (
						<div
							key={i}
							className={`flex gap-2 ${i % 2 === 0 ? '' : 'flex-row-reverse'}`}
						>
							<Skeleton className="h-8 w-8 rounded-full" />
							<Skeleton className={`h-16 w-48 rounded-2xl ${i % 2 === 0 ? 'rounded-bl-md' : 'rounded-br-md'}`} />
						</div>
					))}
				</div>
			</div>

			{/* Input skeleton */}
			<div className="border-t p-4">
				<div className="mx-auto flex max-w-3xl gap-2">
					<Skeleton className="h-10 flex-1 rounded-md" />
					<Skeleton className="h-10 w-10 rounded-md" />
				</div>
			</div>
		</div>
	)
}

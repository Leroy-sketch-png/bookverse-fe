'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { formatDistanceToNow } from 'date-fns'
import {
	MessageSquare,
	Search,
	Inbox,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'

import { useConversations } from '@/hooks/use-messaging'
import { useAuthStore } from '@/store'
import type { ConversationSummary } from '@/lib/@types/messaging.type'
import routes from '@/configs/routes'

// Custom debounce hook for consistent 300ms pattern
function useDebouncedValue<T>(value: T, delay: number = 300): T {
	const [debouncedValue, setDebouncedValue] = useState(value)
	useEffect(() => {
		const timer = setTimeout(() => setDebouncedValue(value), delay)
		return () => clearTimeout(timer)
	}, [value, delay])
	return debouncedValue
}

export default function MessagesPage() {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const [searchQuery, setSearchQuery] = useState('')
	const debouncedSearch = useDebouncedValue(searchQuery, 300)
	const { data, isLoading, error } = useConversations(0)

	// Auth guard - must be in useEffect to avoid render-time navigation
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	// Show loading while checking auth
	if (!hasHydrated || !isLoggedIn) {
		return <MessagesPageSkeleton />
	}

	const conversations = data?.content || []
	// Use debounced search for filtering (300ms delay for consistent pattern)
	const filteredConversations = debouncedSearch
		? conversations.filter((c) =>
				c.otherParty.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
				c.listing?.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
				c.lastMessage?.preview.toLowerCase().includes(debouncedSearch.toLowerCase())
		  )
		: conversations

	return (
		<div className="container mx-auto max-w-4xl px-4 py-6">
			{/* Header - No back button needed, dashboard layout provides navigation */}
			<div className="mb-6">
				<h1 className="text-2xl font-bold text-charcoal">Messages</h1>
				<p className="text-walnut text-sm">
					Your conversations with sellers and buyers
				</p>
			</div>

			{/* Search */}
			<div className="relative mb-6">
				<Search className="text-muted-foreground absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
				<Input
					placeholder="Search conversations..."
					value={searchQuery}
					onChange={(e) => setSearchQuery(e.target.value)}
					className="pl-10"
				/>
			</div>

			{/* Loading */}
			{isLoading && (
				<div className="space-y-4">
					{[...Array(5)].map((_, i) => (
						<ConversationSkeleton key={i} />
					))}
				</div>
			)}

			{/* Error */}
			{error && (
				<Card className="border-destructive">
					<CardContent className="py-8 text-center">
						<p className="text-destructive">Failed to load conversations</p>
						<Button
							variant="outline"
							className="mt-4"
							onClick={() => window.location.reload()}
						>
							Retry
						</Button>
					</CardContent>
				</Card>
			)}

			{/* Empty State */}
			{!isLoading && !error && filteredConversations.length === 0 && (
				<Card>
					<CardContent className="py-16 text-center">
						<Inbox className="text-muted-foreground mx-auto mb-4 h-16 w-16" />
						<h3 className="mb-2 text-lg font-semibold">No messages yet</h3>
						<p className="text-muted-foreground mb-4">
							{searchQuery
								? 'No conversations match your search'
								: 'Start a conversation by contacting a seller'}
						</p>
						<Button onClick={() => router.push('/')}>
							Browse Listings
						</Button>
					</CardContent>
				</Card>
			)}

			{/* Conversations List */}
			{!isLoading && !error && filteredConversations.length > 0 && (
				<div className="space-y-2">
					{filteredConversations.map((conversation) => (
						<ConversationCard
							key={conversation.id}
							conversation={conversation}
							onClick={() => router.push(routes.messages.detail(conversation.id))}
						/>
					))}
				</div>
			)}
		</div>
	)
}

// ─────────────────────────────────────────────────────────────────────────────
// Conversation Card Component
// ─────────────────────────────────────────────────────────────────────────────

interface ConversationCardProps {
	conversation: ConversationSummary
	onClick: () => void
}

function ConversationCard({ conversation, onClick }: ConversationCardProps) {
	const { otherParty, listing, lastMessage, unreadCount, updatedAt } = conversation

	return (
		<Card
			className="cursor-pointer transition-colors hover:bg-accent/50 focus:outline-none focus:ring-2 focus:ring-burgundy"
			onClick={onClick}
			onKeyDown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault()
					onClick()
				}
			}}
			role="button"
			tabIndex={0}
		>
			<CardContent className="flex gap-4 p-4">
				{/* Avatar */}
				<div className="relative">
					<div className="h-12 w-12 overflow-hidden rounded-full bg-muted">
						{otherParty.avatar ? (
							<Image
								src={otherParty.avatar}
								alt={otherParty.name}
								width={48}
								height={48}
								className="h-full w-full object-cover"
							/>
						) : (
							<div className="flex h-full w-full items-center justify-center">
								<MessageSquare className="h-6 w-6 text-muted-foreground" />
							</div>
						)}
					</div>
					{unreadCount > 0 && (
						<Badge
							variant="destructive"
							className="absolute -right-1 -top-1 h-5 min-w-5 justify-center rounded-full px-1 text-xs"
						>
							{unreadCount > 9 ? '9+' : unreadCount}
						</Badge>
					)}
				</div>

				{/* Content */}
				<div className="flex-1 overflow-hidden">
					<div className="flex items-center justify-between gap-2">
						<div className="flex items-center gap-2">
							<span className={`font-medium ${unreadCount > 0 ? 'font-semibold' : ''}`}>
								{otherParty.name}
							</span>
							{otherParty.isPro && (
								<Badge variant="secondary" className="text-xs">PRO</Badge>
							)}
						</div>
						<span className="text-xs text-muted-foreground">
							{lastMessage?.sentAt
								? formatDistanceToNow(new Date(lastMessage.sentAt), { addSuffix: true })
								: formatDistanceToNow(new Date(updatedAt), { addSuffix: true })}
						</span>
					</div>

					{/* Listing preview */}
					{listing && (
						<div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
							<span className="truncate">Re: {listing.title}</span>
						</div>
					)}

					{/* Last message preview */}
					{lastMessage && (
						<p className={`mt-1 truncate text-sm ${unreadCount > 0 ? 'text-foreground' : 'text-muted-foreground'}`}>
							{lastMessage.isFromMe && <span className="text-muted-foreground">You: </span>}
							{lastMessage.preview}
						</p>
					)}
				</div>

				{/* Listing thumbnail */}
				{listing?.thumbnail && (
					<div className="hidden h-12 w-12 flex-shrink-0 overflow-hidden rounded-md sm:block">
						<Image
							src={listing.thumbnail}
							alt={listing.title}
							width={48}
							height={48}
							className="h-full w-full object-cover"
						/>
					</div>
				)}
			</CardContent>
		</Card>
	)
}

// ─────────────────────────────────────────────────────────────────────────────
// Skeleton
// ─────────────────────────────────────────────────────────────────────────────

function ConversationSkeleton() {
	return (
		<Card>
			<CardContent className="flex gap-4 p-4">
				<Skeleton className="h-12 w-12 rounded-full" />
				<div className="flex-1 space-y-2">
					<Skeleton className="h-4 w-32" />
					<Skeleton className="h-3 w-48" />
					<Skeleton className="h-3 w-full" />
				</div>
			</CardContent>
		</Card>
	)
}

function MessagesPageSkeleton() {
	return (
		<div className="container mx-auto max-w-4xl px-4 py-6">
			<div className="mb-6 flex items-center gap-4">
				<Skeleton className="h-10 w-10 rounded-md" />
				<div className="space-y-2">
					<Skeleton className="h-6 w-32" />
					<Skeleton className="h-4 w-56" />
				</div>
			</div>
			<Skeleton className="mb-6 h-10 w-full rounded-md" />
			<div className="space-y-3">
				{Array.from({ length: 5 }).map((_, i) => (
					<ConversationSkeleton key={i} />
				))}
			</div>
		</div>
	)
}

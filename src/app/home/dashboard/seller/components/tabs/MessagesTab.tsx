'use client'

import { useState, useRef, useEffect } from 'react'
import {
	MessageSquare,
	Send,
	Search,
	MoreVertical,
	Phone,
	Video,
	Archive,
	Trash2,
	Star,
	StarOff,
	Check,
	CheckCheck,
	Image as ImageIcon,
	Paperclip,
	Smile,
	ChevronLeft,
	Package,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

// Types for messaging
interface Message {
	id: string
	senderId: string
	content: string
	timestamp: Date
	status: 'sent' | 'delivered' | 'read'
	type: 'text' | 'image' | 'order-link'
	orderRef?: string
}

interface Conversation {
	id: string
	customer: {
		id: string
		name: string
		avatar?: string
		isOnline: boolean
	}
	lastMessage: string
	lastMessageTime: Date
	unreadCount: number
	isStarred: boolean
	orderRef?: string
	messages: Message[]
}

// Mock data for conversations (will be replaced with API calls)
const mockConversations: Conversation[] = [
	{
		id: '1',
		customer: {
			id: 'c1',
			name: 'Sarah Johnson',
			avatar: '',
			isOnline: true,
		},
		lastMessage: 'Is the book still available?',
		lastMessageTime: new Date(Date.now() - 1000 * 60 * 5), // 5 mins ago
		unreadCount: 2,
		isStarred: true,
		orderRef: 'ORD-2024-001',
		messages: [
			{
				id: 'm1',
				senderId: 'c1',
				content: 'Hi, I saw your listing for "The Great Gatsby"',
				timestamp: new Date(Date.now() - 1000 * 60 * 30),
				status: 'read',
				type: 'text',
			},
			{
				id: 'm2',
				senderId: 'seller',
				content:
					"Hello! Yes, it's a first edition in excellent condition. Would you like more photos?",
				timestamp: new Date(Date.now() - 1000 * 60 * 25),
				status: 'read',
				type: 'text',
			},
			{
				id: 'm3',
				senderId: 'c1',
				content: 'Yes please! And is the price negotiable?',
				timestamp: new Date(Date.now() - 1000 * 60 * 10),
				status: 'read',
				type: 'text',
			},
			{
				id: 'm4',
				senderId: 'c1',
				content: 'Is the book still available?',
				timestamp: new Date(Date.now() - 1000 * 60 * 5),
				status: 'delivered',
				type: 'text',
			},
		],
	},
	{
		id: '2',
		customer: {
			id: 'c2',
			name: 'Michael Chen',
			avatar: '',
			isOnline: false,
		},
		lastMessage: 'Thank you for the quick shipping!',
		lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
		unreadCount: 0,
		isStarred: false,
		orderRef: 'ORD-2024-002',
		messages: [
			{
				id: 'm5',
				senderId: 'c2',
				content: 'Just received the book, it looks great!',
				timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
				status: 'read',
				type: 'text',
			},
			{
				id: 'm6',
				senderId: 'seller',
				content:
					"Wonderful! I'm glad you're happy with it. Don't forget to leave a review! 😊",
				timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.5),
				status: 'read',
				type: 'text',
			},
			{
				id: 'm7',
				senderId: 'c2',
				content: 'Thank you for the quick shipping!',
				timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
				status: 'read',
				type: 'text',
			},
		],
	},
	{
		id: '3',
		customer: {
			id: 'c3',
			name: 'Emily Davis',
			avatar: '',
			isOnline: true,
		},
		lastMessage: 'Can you hold the book for me until Friday?',
		lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
		unreadCount: 1,
		isStarred: false,
		messages: [
			{
				id: 'm8',
				senderId: 'c3',
				content: "I'm interested in the vintage cookbook collection",
				timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25),
				status: 'read',
				type: 'text',
			},
			{
				id: 'm9',
				senderId: 'seller',
				content:
					"Great choice! It's a complete set from the 1960s. All in very good condition.",
				timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24.5),
				status: 'read',
				type: 'text',
			},
			{
				id: 'm10',
				senderId: 'c3',
				content: 'Can you hold the book for me until Friday?',
				timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
				status: 'delivered',
				type: 'text',
			},
		],
	},
]

// Helper to format relative time
const formatRelativeTime = (date: Date) => {
	const now = new Date()
	const diff = now.getTime() - date.getTime()
	const mins = Math.floor(diff / 60000)
	const hours = Math.floor(diff / 3600000)
	const days = Math.floor(diff / 86400000)

	if (mins < 1) return 'Just now'
	if (mins < 60) return `${mins}m ago`
	if (hours < 24) return `${hours}h ago`
	if (days < 7) return `${days}d ago`
	return date.toLocaleDateString()
}

const formatMessageTime = (date: Date) => {
	return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

const MessagesTab = () => {
	const [conversations, setConversations] =
		useState<Conversation[]>(mockConversations)
	const [selectedConversation, setSelectedConversation] =
		useState<Conversation | null>(null)
	const [searchQuery, setSearchQuery] = useState('')
	const [newMessage, setNewMessage] = useState('')
	const [isMobileViewingChat, setIsMobileViewingChat] = useState(false)
	const messagesEndRef = useRef<HTMLDivElement>(null)

	// Filter conversations based on search
	const filteredConversations = conversations.filter(
		conv =>
			conv.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase()),
	)

	// Scroll to bottom of messages
	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
	}

	useEffect(() => {
		if (selectedConversation) {
			scrollToBottom()
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedConversation?.messages.length])

	// Handle sending a message
	const handleSendMessage = () => {
		if (!newMessage.trim() || !selectedConversation) return

		const newMsg: Message = {
			id: `m${Date.now()}`,
			senderId: 'seller',
			content: newMessage.trim(),
			timestamp: new Date(),
			status: 'sent',
			type: 'text',
		}

		// Update conversations
		setConversations(prev =>
			prev.map(conv =>
				conv.id === selectedConversation.id
					? {
							...conv,
							messages: [...conv.messages, newMsg],
							lastMessage: newMessage.trim(),
							lastMessageTime: new Date(),
						}
					: conv,
			),
		)

		// Update selected conversation
		setSelectedConversation(prev =>
			prev
				? {
						...prev,
						messages: [...prev.messages, newMsg],
						lastMessage: newMessage.trim(),
						lastMessageTime: new Date(),
					}
				: null,
		)

		setNewMessage('')

		// Simulate message status update (in real app, this would come from WebSocket)
		setTimeout(() => {
			setConversations(prev =>
				prev.map(conv =>
					conv.id === selectedConversation.id
						? {
								...conv,
								messages: conv.messages.map(m =>
									m.id === newMsg.id ? { ...m, status: 'delivered' } : m,
								),
							}
						: conv,
				),
			)
		}, 1000)
	}

	// Toggle star
	const toggleStar = (convId: string) => {
		setConversations(prev =>
			prev.map(conv =>
				conv.id === convId ? { ...conv, isStarred: !conv.isStarred } : conv,
			),
		)
	}

	// Select conversation
	const handleSelectConversation = (conv: Conversation) => {
		// Mark as read
		setConversations(prev =>
			prev.map(c => (c.id === conv.id ? { ...c, unreadCount: 0 } : c)),
		)
		setSelectedConversation({ ...conv, unreadCount: 0 })
		setIsMobileViewingChat(true)
	}

	// Back to list on mobile
	const handleBackToList = () => {
		setIsMobileViewingChat(false)
		setSelectedConversation(null)
	}

	// Total unread count
	const totalUnread = conversations.reduce(
		(sum, conv) => sum + conv.unreadCount,
		0,
	)

	return (
		<div className='h-[calc(100vh-200px)] min-h-[500px] flex flex-col'>
			{/* Header */}
			<div className='flex items-center justify-between mb-4'>
				<div>
					<h1 className='text-2xl font-semibold flex items-center gap-2'>
						Messages
						{totalUnread > 0 && (
							<Badge className='bg-orange-600 text-white'>
								{totalUnread} new
							</Badge>
						)}
					</h1>
					<p className='text-sm text-muted-foreground'>
						{conversations.length} conversations
					</p>
				</div>
			</div>

			{/* Main Chat Container */}
			<div className='flex-1 border border-border rounded-lg overflow-hidden bg-card flex'>
				{/* Conversation List */}
				<div
					className={cn(
						'w-full md:w-80 lg:w-96 border-r border-border flex flex-col',
						isMobileViewingChat && 'hidden md:flex',
					)}
				>
					{/* Search */}
					<div className='p-3 border-b border-border'>
						<div className='relative'>
							<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
							<Input
								placeholder='Search conversations...'
								value={searchQuery}
								onChange={e => setSearchQuery(e.target.value)}
								className='pl-9'
							/>
						</div>
					</div>

					{/* Conversation List */}
					<div className='flex-1 overflow-y-auto'>
						{filteredConversations.length === 0 ? (
							<div className='p-8 text-center text-muted-foreground'>
								<MessageSquare className='h-12 w-12 mx-auto mb-3 opacity-50' />
								<p>No conversations found</p>
							</div>
						) : (
							filteredConversations.map(conv => (
								<button
									key={conv.id}
									onClick={() => handleSelectConversation(conv)}
									className={cn(
										'w-full p-3 flex items-start gap-3 hover:bg-muted/50 transition-colors border-b border-border text-left',
										selectedConversation?.id === conv.id && 'bg-muted',
									)}
								>
									<div className='relative flex-shrink-0'>
										<Avatar>
											<AvatarImage src={conv.customer.avatar} />
											<AvatarFallback className='bg-orange-100 text-orange-700'>
												{conv.customer.name
													.split(' ')
													.map(n => n[0])
													.join('')}
											</AvatarFallback>
										</Avatar>
										{conv.customer.isOnline && (
											<div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card' />
										)}
									</div>
									<div className='flex-1 min-w-0'>
										<div className='flex items-center justify-between gap-2'>
											<span className='font-medium truncate flex items-center gap-1'>
												{conv.customer.name}
												{conv.isStarred && (
													<Star className='h-3 w-3 fill-yellow-400 text-yellow-400' />
												)}
											</span>
											<span className='text-xs text-muted-foreground whitespace-nowrap'>
												{formatRelativeTime(conv.lastMessageTime)}
											</span>
										</div>
										<div className='flex items-center justify-between gap-2 mt-1'>
											<p className='text-sm text-muted-foreground truncate'>
												{conv.lastMessage}
											</p>
											{conv.unreadCount > 0 && (
												<Badge
													variant='default'
													className='bg-orange-600 text-white text-xs px-1.5 min-w-[20px] h-5'
												>
													{conv.unreadCount}
												</Badge>
											)}
										</div>
										{conv.orderRef && (
											<div className='flex items-center gap-1 mt-1'>
												<Package className='h-3 w-3 text-muted-foreground' />
												<span className='text-xs text-muted-foreground'>
													{conv.orderRef}
												</span>
											</div>
										)}
									</div>
								</button>
							))
						)}
					</div>
				</div>

				{/* Chat Area */}
				<div
					className={cn(
						'flex-1 flex flex-col',
						!isMobileViewingChat && 'hidden md:flex',
					)}
				>
					{selectedConversation ? (
						<>
							{/* Chat Header */}
							<div className='p-3 border-b border-border flex items-center justify-between bg-muted/30'>
								<div className='flex items-center gap-3'>
									<Button
										variant='ghost'
										size='icon'
										className='md:hidden'
										onClick={handleBackToList}
									>
										<ChevronLeft className='h-5 w-5' />
									</Button>
									<div className='relative'>
										<Avatar>
											<AvatarImage src={selectedConversation.customer.avatar} />
											<AvatarFallback className='bg-orange-100 text-orange-700'>
												{selectedConversation.customer.name
													.split(' ')
													.map(n => n[0])
													.join('')}
											</AvatarFallback>
										</Avatar>
										{selectedConversation.customer.isOnline && (
											<div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card' />
										)}
									</div>
									<div>
										<h3 className='font-medium'>
											{selectedConversation.customer.name}
										</h3>
										<p className='text-xs text-muted-foreground'>
											{selectedConversation.customer.isOnline ? (
												<span className='text-green-600'>Online</span>
											) : (
												'Offline'
											)}
										</p>
									</div>
								</div>
								<div className='flex items-center gap-1'>
									<Button variant='ghost' size='icon' title='Voice call'>
										<Phone className='h-4 w-4' />
									</Button>
									<Button variant='ghost' size='icon' title='Video call'>
										<Video className='h-4 w-4' />
									</Button>
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<Button variant='ghost' size='icon'>
												<MoreVertical className='h-4 w-4' />
											</Button>
										</DropdownMenuTrigger>
										<DropdownMenuContent align='end'>
											<DropdownMenuItem
												onClick={() => toggleStar(selectedConversation.id)}
											>
												{selectedConversation.isStarred ? (
													<>
														<StarOff className='h-4 w-4 mr-2' />
														Unstar
													</>
												) : (
													<>
														<Star className='h-4 w-4 mr-2' />
														Star conversation
													</>
												)}
											</DropdownMenuItem>
											<DropdownMenuItem>
												<Archive className='h-4 w-4 mr-2' />
												Archive
											</DropdownMenuItem>
											<DropdownMenuSeparator />
											<DropdownMenuItem className='text-red-600'>
												<Trash2 className='h-4 w-4 mr-2' />
												Delete conversation
											</DropdownMenuItem>
										</DropdownMenuContent>
									</DropdownMenu>
								</div>
							</div>

							{/* Messages Area */}
							<div className='flex-1 overflow-y-auto p-4 space-y-4'>
								{selectedConversation.messages.map((msg, idx) => {
									const isSeller = msg.senderId === 'seller'
									const showTimestamp =
										idx === 0 ||
										msg.timestamp.getTime() -
											selectedConversation.messages[
												idx - 1
											].timestamp.getTime() >
											300000 // 5 mins gap

									return (
										<div key={msg.id}>
											{showTimestamp && (
												<div className='text-center text-xs text-muted-foreground my-4'>
													{msg.timestamp.toLocaleDateString() ===
													new Date().toLocaleDateString()
														? 'Today'
														: msg.timestamp.toLocaleDateString()}{' '}
													{formatMessageTime(msg.timestamp)}
												</div>
											)}
											<div
												className={cn(
													'flex',
													isSeller ? 'justify-end' : 'justify-start',
												)}
											>
												<div
													className={cn(
														'max-w-[75%] rounded-2xl px-4 py-2',
														isSeller
															? 'bg-orange-600 text-white rounded-br-md'
															: 'bg-muted rounded-bl-md',
													)}
												>
													<p className='text-sm whitespace-pre-wrap'>
														{msg.content}
													</p>
													<div
														className={cn(
															'flex items-center justify-end gap-1 mt-1',
															isSeller
																? 'text-orange-200'
																: 'text-muted-foreground',
														)}
													>
														<span className='text-xs'>
															{formatMessageTime(msg.timestamp)}
														</span>
														{isSeller && (
															<>
																{msg.status === 'sent' && (
																	<Check className='h-3 w-3' />
																)}
																{msg.status === 'delivered' && (
																	<CheckCheck className='h-3 w-3' />
																)}
																{msg.status === 'read' && (
																	<CheckCheck className='h-3 w-3 text-blue-300' />
																)}
															</>
														)}
													</div>
												</div>
											</div>
										</div>
									)
								})}
								<div ref={messagesEndRef} />
							</div>

							{/* Message Input */}
							<div className='p-3 border-t border-border bg-muted/30'>
								<div className='flex items-end gap-2'>
									<div className='flex gap-1'>
										<Button
											variant='ghost'
											size='icon'
											className='text-muted-foreground'
										>
											<Paperclip className='h-5 w-5' />
										</Button>
										<Button
											variant='ghost'
											size='icon'
											className='text-muted-foreground'
										>
											<ImageIcon className='h-5 w-5' />
										</Button>
									</div>
									<div className='flex-1 relative'>
										<Input
											placeholder='Type a message...'
											value={newMessage}
											onChange={e => setNewMessage(e.target.value)}
											onKeyDown={e => {
												if (e.key === 'Enter' && !e.shiftKey) {
													e.preventDefault()
													handleSendMessage()
												}
											}}
											className='pr-10'
										/>
										<Button
											variant='ghost'
											size='icon'
											className='absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground'
										>
											<Smile className='h-5 w-5' />
										</Button>
									</div>
									<Button
										onClick={handleSendMessage}
										disabled={!newMessage.trim()}
										className='bg-orange-600 hover:bg-orange-700 text-white'
									>
										<Send className='h-4 w-4' />
									</Button>
								</div>
							</div>
						</>
					) : (
						/* Empty State */
						<div className='flex-1 flex items-center justify-center'>
							<div className='text-center'>
								<div className='p-4 bg-muted rounded-full inline-block mb-4'>
									<MessageSquare className='h-12 w-12 text-muted-foreground' />
								</div>
								<h3 className='text-lg font-medium mb-2'>
									Select a conversation
								</h3>
								<p className='text-muted-foreground max-w-sm'>
									Choose a conversation from the list to start messaging with
									your customers
								</p>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}

export default MessagesTab

'use client'

import { useState, FormEvent, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { MessageCircle, Send, Check, Loader2 } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAuthStore } from '@/store/authStore'
import { useCreateConversation } from '@/hooks/use-messaging'
import routes from '@/configs/routes'

interface ContactSellerModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	sellerName: string
	sellerId?: number
	listingId?: number
	listingTitle?: string
}

/**
 * Modal for contacting a seller about a listing.
 * Creates a real conversation via the messaging API.
 */
export function ContactSellerModal({ 
	open, 
	onOpenChange, 
	sellerName,
	sellerId,
	listingId,
	listingTitle 
}: ContactSellerModalProps) {
	const router = useRouter()
	const { isLoggedIn } = useAuthStore()
	const [message, setMessage] = useState('')
	const createConversation = useCreateConversation()
	const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null)

	// Cleanup timeout on unmount
	useEffect(() => {
		return () => {
			if (closeTimeoutRef.current) {
				clearTimeout(closeTimeoutRef.current)
			}
		}
	}, [])

	// Pre-fill message with listing context
	useEffect(() => {
		if (open && listingTitle) {
			setMessage(`Hi! I'm interested in "${listingTitle}". `)
		}
	}, [open, listingTitle])

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault()
		
		if (!isLoggedIn) {
			toast.error('Please log in to send messages')
			onOpenChange(false)
			router.push(routes.logIn)
			return
		}

		if (!sellerId) {
			toast.error('Unable to contact this seller')
			return
		}

		if (!message.trim()) {
			toast.error('Please enter a message')
			return
		}

		if (message.trim().length < 10) {
			toast.error('Message is too short. Please provide more details.')
			return
		}

		if (message.trim().length > 2000) {
			toast.error('Message is too long. Please keep it under 2000 characters.')
			return
		}

		createConversation.mutate(
			{
				sellerId,
				listingId,
				initialMessage: message.trim(),
			},
			{
				onSuccess: (conversation) => {
					toast.success('Message sent!')
					onOpenChange(false)
					// Navigate to conversation
					router.push(routes.messages.detail(conversation.id))
				},
				onError: () => {
					toast.error('Failed to send message. Please try again.')
				},
			}
		)
	}

	const handleClose = () => {
		onOpenChange(false)
		// Reset form after closing animation
		if (closeTimeoutRef.current) {
			clearTimeout(closeTimeoutRef.current)
		}
		closeTimeoutRef.current = setTimeout(() => {
			setMessage('')
		}, 200)
	}

	const isSuccess = createConversation.isSuccess

	return (
		<Dialog open={open} onOpenChange={handleClose}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle className="flex items-center gap-2">
						<MessageCircle className="w-5 h-5 text-burgundy" />
						Contact {sellerName}
					</DialogTitle>
					<DialogDescription>
						{listingTitle 
							? `Send a message about "${listingTitle}"`
							: 'Send a message to this seller'}
					</DialogDescription>
				</DialogHeader>
				
				{isSuccess ? (
					<div className="flex flex-col items-center py-8 text-center">
						<div className="w-16 h-16 rounded-full bg-forest/10 flex items-center justify-center mb-4">
							<Check className="w-8 h-8 text-forest" />
						</div>
						<h3 className="text-lg font-semibold text-charcoal mb-2">
							Message Sent!
						</h3>
						<p className="text-sm text-walnut max-w-sm mb-4">
							Your conversation with {sellerName} has started. 
							Check your inbox for their reply.
						</p>
						<Button
							onClick={() => router.push(routes.messages.inbox)}
							className="mt-2"
						>
							Go to Messages
						</Button>
					</div>
				) : (
					<form onSubmit={handleSubmit} className="space-y-4 py-2">
						<div className="space-y-2">
							<Label htmlFor="message">Your Message</Label>
							<Textarea
								id="message"
								value={message}
								onChange={(e) => setMessage(e.target.value)}
								placeholder="Ask about book condition, shipping times, bundle deals, or anything else..."
								className="min-h-[120px] resize-none"
								disabled={createConversation.isPending}
								maxLength={2000}
								required
							/>
							<p className="text-xs text-stone">
								{message.length}/2000 characters
							</p>
						</div>
					</form>
				)}
				
				<div className="flex justify-end gap-2 pt-2">
					<Button
						variant="outline"
						onClick={handleClose}
						disabled={createConversation.isPending}
					>
						{isSuccess ? 'Close' : 'Cancel'}
					</Button>
					{!isSuccess && (
						<Button
							onClick={handleSubmit}
							disabled={createConversation.isPending || !message.trim()}
							className="gap-2"
						>
							{createConversation.isPending ? (
								<>
									<Loader2 className="w-4 h-4 animate-spin" />
									Sending...
								</>
							) : (
								<>
									<Send className="w-4 h-4" />
									Send Message
								</>
							)}
						</Button>
					)}
				</div>
			</DialogContent>
		</Dialog>
	)
}

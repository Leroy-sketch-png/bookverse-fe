'use client'

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { MessageCircle, Mail, Clock } from 'lucide-react'

interface ContactSellerModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	sellerName: string
}

/**
 * Modal shown when user clicks "Contact Seller" button.
 * Currently shows a "coming soon" message since messaging system is not yet implemented.
 * In the future, this will open a chat interface or messaging form.
 */
export function ContactSellerModal({ open, onOpenChange, sellerName }: ContactSellerModalProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle className="flex items-center gap-2">
						<MessageCircle className="w-5 h-5 text-burgundy" />
						Contact {sellerName}
					</DialogTitle>
					<DialogDescription>
						Direct messaging between buyers and sellers
					</DialogDescription>
				</DialogHeader>
				
				<div className="flex flex-col items-center py-6 text-center">
					<div className="w-16 h-16 rounded-full bg-linen flex items-center justify-center mb-4">
						<Clock className="w-8 h-8 text-walnut" />
					</div>
					<h3 className="text-lg font-semibold text-charcoal mb-2">
						Messaging Coming Soon
					</h3>
					<p className="text-sm text-walnut max-w-sm">
						We&apos;re building a secure messaging system so you can communicate directly with sellers about listings, shipping, and more.
					</p>
				</div>
				
				<div className="bg-linen/50 rounded-lg p-4 space-y-3">
					<h4 className="text-sm font-medium text-charcoal">In the meantime:</h4>
					<ul className="text-sm text-walnut space-y-2">
						<li className="flex items-start gap-2">
							<Mail className="w-4 h-4 mt-0.5 text-burgundy flex-shrink-0" />
							<span>Check the seller&apos;s profile for contact information</span>
						</li>
						<li className="flex items-start gap-2">
							<MessageCircle className="w-4 h-4 mt-0.5 text-burgundy flex-shrink-0" />
							<span>Leave a review after purchase to share your experience</span>
						</li>
					</ul>
				</div>
				
				<div className="flex justify-end pt-2">
					<Button
						variant="outline"
						onClick={() => onOpenChange(false)}
					>
						Got it
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	)
}

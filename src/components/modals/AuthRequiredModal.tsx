'use client'

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { LogIn, UserPlus, ShoppingCart, Heart, MessageSquare, Store } from 'lucide-react'
import Link from 'next/link'
import routes from '@/configs/routes'

// P5 #173: Added 'messages' action for guest discoverability
// Rabbit Hole Fix: Added 'become_seller' for seller onboarding
export type AuthRequiredAction = 'cart' | 'wishlist' | 'checkout' | 'review' | 'messages' | 'become_seller' | 'generic'

interface AuthRequiredModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	action?: AuthRequiredAction
	/** Optional: redirect back to this path after login */
	returnTo?: string
}

const actionConfig: Record<AuthRequiredAction, { icon: React.ReactNode; title: string; description: string }> = {
	cart: {
		icon: <ShoppingCart className='w-12 h-12 text-primary mx-auto mb-4' />,
		title: 'Sign in to add to cart',
		description: 'Create an account or sign in to save items to your cart and complete your purchase.',
	},
	wishlist: {
		icon: <Heart className='w-12 h-12 text-rose-500 mx-auto mb-4' />,
		title: 'Sign in to save favorites',
		description: 'Create an account or sign in to save books to your wishlist for easy access later.',
	},
	checkout: {
		icon: <ShoppingCart className='w-12 h-12 text-primary mx-auto mb-4' />,
		title: 'Sign in to checkout',
		description: 'Create an account or sign in to complete your purchase securely.',
	},
	review: {
		icon: <UserPlus className='w-12 h-12 text-primary mx-auto mb-4' />,
		title: 'Sign in to write a review',
		description: 'Only verified buyers can write reviews. Sign in to share your experience.',
	},
	messages: {
		icon: <MessageSquare className='w-12 h-12 text-navy mx-auto mb-4' />,
		title: 'Sign in to message sellers',
		description: 'Create an account or sign in to contact sellers and negotiate deals.',
	},
	become_seller: {
		icon: <Store className='w-12 h-12 text-burgundy mx-auto mb-4' />,
		title: 'Sign in to become a seller',
		description: 'Create an account or sign in to start selling your books on Bookverse.',
	},
	generic: {
		icon: <LogIn className='w-12 h-12 text-primary mx-auto mb-4' />,
		title: 'Sign in required',
		description: 'Please sign in or create an account to continue.',
	},
}

export function AuthRequiredModal({ 
	open, 
	onOpenChange, 
	action = 'generic',
	returnTo 
}: AuthRequiredModalProps) {
	const config = actionConfig[action]
	
	// Build login URL with optional return path
	const loginUrl = returnTo 
		? `${routes.logIn}?returnTo=${encodeURIComponent(returnTo)}`
		: routes.logIn
	
	const signUpUrl = returnTo
		? `${routes.signUp}?returnTo=${encodeURIComponent(returnTo)}`
		: routes.signUp

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className='sm:max-w-md'>
				<DialogHeader className='text-center sm:text-center'>
					{config.icon}
					<DialogTitle className='text-xl'>{config.title}</DialogTitle>
					<DialogDescription className='text-base'>
						{config.description}
					</DialogDescription>
				</DialogHeader>
				
				<DialogFooter className='flex-col gap-2 sm:flex-col'>
					<Link href={loginUrl} className='w-full'>
						<Button className='w-full' size='lg'>
							<LogIn className='mr-2 h-4 w-4' />
							Sign In
						</Button>
					</Link>
					<Link href={signUpUrl} className='w-full'>
						<Button variant='outline' className='w-full' size='lg'>
							<UserPlus className='mr-2 h-4 w-4' />
							Create Account
						</Button>
					</Link>
					<Button 
						variant='ghost' 
						className='w-full text-muted-foreground' 
						onClick={() => onOpenChange(false)}
					>
						Continue Browsing
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}

export default AuthRequiredModal

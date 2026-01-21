'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Bell, CheckCircle, Package, MessageSquare, Tag, Star } from 'lucide-react'
import { useAuthStore } from '@/store'
import routes from '@/configs/routes'
import Loading from '@/components/ui/loading'

/**
 * Notifications Page — Placeholder for Demo
 * 
 * This page shows a user's notification center.
 * Currently shows sample notifications to demonstrate the UI pattern.
 * 
 * Future: Connect to real notification backend with WebSocket updates.
 */

// Demo notifications - realistic scenarios
const DEMO_NOTIFICATIONS = [
	{
		id: 1,
		type: 'order',
		icon: Package,
		title: 'Order Shipped!',
		message: 'Your order #BV-2026-00142 is on its way.',
		time: '2 hours ago',
		read: false,
	},
	{
		id: 2,
		type: 'message',
		icon: MessageSquare,
		title: 'New message from BookLover',
		message: 'Thanks for your quick response! I\'ll take it.',
		time: '5 hours ago',
		read: false,
	},
	{
		id: 3,
		type: 'promo',
		icon: Tag,
		title: '20% off Vietnamese Literature',
		message: 'Limited time offer on books you love.',
		time: '1 day ago',
		read: true,
	},
	{
		id: 4,
		type: 'review',
		icon: Star,
		title: 'New review on your listing',
		message: '"Great condition, fast shipping!" - 5 stars',
		time: '2 days ago',
		read: true,
	},
	{
		id: 5,
		type: 'order',
		icon: CheckCircle,
		title: 'Order Delivered',
		message: 'Your order #BV-2026-00138 was delivered.',
		time: '3 days ago',
		read: true,
	},
]

export default function NotificationsPage() {
	const router = useRouter()
	const { isLoggedIn, hasHydrated } = useAuthStore()

	// Redirect if not logged in
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [isLoggedIn, hasHydrated, router])

	if (!hasHydrated) {
		return <Loading />
	}

	const unreadCount = DEMO_NOTIFICATIONS.filter(n => !n.read).length

	return (
		<div className='min-h-screen bg-background'>
			<div className='max-w-2xl mx-auto px-4 py-8'>
				{/* Header */}
				<div className='flex items-center justify-between mb-6'>
					<div className='flex items-center gap-3'>
						<div className='p-2 bg-burgundy/10 rounded-lg'>
							<Bell className='w-6 h-6 text-burgundy' />
						</div>
						<div>
							<h1 className='text-2xl font-bold text-charcoal'>Notifications</h1>
							<p className='text-sm text-walnut'>
								{unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
							</p>
						</div>
					</div>
					
					{unreadCount > 0 && (
						<button className='text-sm text-burgundy hover:underline'>
							Mark all as read
						</button>
					)}
				</div>

				{/* Notification List */}
				<div className='space-y-2'>
					{DEMO_NOTIFICATIONS.map((notification) => {
						const IconComponent = notification.icon
						return (
							<div
								key={notification.id}
								className={`p-4 rounded-lg border transition-colors cursor-pointer hover:bg-parchment/50 ${
									notification.read
										? 'bg-white border-linen'
										: 'bg-burgundy/5 border-burgundy/20'
								}`}
							>
								<div className='flex gap-3'>
									<div className={`p-2 rounded-full ${
										notification.read ? 'bg-stone/10' : 'bg-burgundy/15'
									}`}>
										<IconComponent className={`w-4 h-4 ${
											notification.read ? 'text-stone' : 'text-burgundy'
										}`} />
									</div>
									<div className='flex-1 min-w-0'>
										<div className='flex items-start justify-between gap-2'>
											<p className={`font-medium ${
												notification.read ? 'text-charcoal' : 'text-burgundy'
											}`}>
												{notification.title}
											</p>
											<span className='text-xs text-stone whitespace-nowrap'>
												{notification.time}
											</span>
										</div>
										<p className='text-sm text-walnut mt-1 line-clamp-2'>
											{notification.message}
										</p>
									</div>
									{!notification.read && (
										<div className='w-2 h-2 rounded-full bg-burgundy mt-2 flex-shrink-0' />
									)}
								</div>
							</div>
						)
					})}
				</div>

				{/* Empty state message */}
				<p className='text-center text-stone text-sm mt-8'>
					Notifications are cleared after 30 days.
				</p>
			</div>
		</div>
	)
}

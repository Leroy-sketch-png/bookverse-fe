'use client'

import { MessageSquare, Clock, Bell } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * MessagesTab - Seller Messaging Center
 * 
 * STATUS: Feature Roadmap (not yet implemented)
 * Backend API for messaging is not available yet.
 * This placeholder replaces the previous mock data implementation.
 * 
 * When real messaging is available:
 * - Create hooks in use-messages.ts
 * - Wire to backend WebSocket/REST APIs
 * - Replace this placeholder with real UI
 */
const MessagesTab = () => {
	const features = [
		{
			icon: MessageSquare,
			title: 'Customer Conversations',
			description: 'Real-time chat with buyers about their orders',
		},
		{
			icon: Bell,
			title: 'Instant Notifications',
			description: 'Get notified when customers message you',
		},
		{
			icon: Clock,
			title: 'Response Time Tracking',
			description: 'Track and improve your response times',
		},
	]

	return (
		<div className='min-h-[60vh] flex flex-col items-center justify-center p-6'>
			{/* Hero Section */}
			<div className='text-center max-w-md mb-8'>
				<div className='w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4'>
					<MessageSquare className='w-8 h-8 text-indigo-500' />
				</div>
				<h2 className='text-2xl font-semibold text-slate-800 mb-2'>
					Messaging Coming Soon
				</h2>
				<p className='text-slate-500'>
					We&apos;re building a powerful messaging system to help you connect
					with your customers. Stay tuned!
				</p>
			</div>

			{/* Features Preview */}
			<div className='grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl w-full'>
				{features.map((feature, idx) => {
					const Icon = feature.icon
					return (
						<Card
							key={idx}
							className={cn(
								'border-dashed border-2 border-slate-200',
								'bg-gradient-to-br from-white to-slate-50',
								'hover:border-indigo-300 transition-colors'
							)}
						>
							<CardContent className='p-4 text-center'>
								<div className='w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center mx-auto mb-3'>
									<Icon className='w-5 h-5 text-indigo-500' />
								</div>
								<h3 className='font-medium text-slate-700 mb-1'>
									{feature.title}
								</h3>
								<p className='text-sm text-slate-500'>{feature.description}</p>
							</CardContent>
						</Card>
					)
				})}
			</div>

			{/* CTA */}
			<div className='mt-8'>
				<Button variant='outline' disabled className='cursor-not-allowed'>
					Notify Me When Available
				</Button>
			</div>
		</div>
	)
}

export default MessagesTab

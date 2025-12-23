'use client'

import { MessageSquare, Mail, Clock, Code, AlertCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const MessagesTab = () => {
	return (
		<div className='space-y-6'>
			{/* Header */}
			<div>
				<h1 className='text-2xl font-semibold'>Messages</h1>
				<p className='text-sm text-muted-foreground mt-1'>
					Communicate with your customers
				</p>
			</div>

			{/* Backend Status Notice */}
			<div className='bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-4'>
				<div className='flex items-start gap-3'>
					<AlertCircle className='h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0' />
					<div>
						<h3 className='font-medium text-amber-800 dark:text-amber-200'>
							Backend Integration Pending
						</h3>
						<p className='text-sm text-amber-700 dark:text-amber-300 mt-1'>
							The messaging API is currently being developed by the backend
							team. This feature will be enabled once the messaging endpoints
							are available.
						</p>
						<div className='flex flex-wrap gap-2 mt-3'>
							<Badge
								variant='outline'
								className='border-amber-400 text-amber-700 dark:text-amber-300'
							>
								<Code className='h-3 w-3 mr-1' />
								API Required
							</Badge>
							<Badge
								variant='outline'
								className='border-amber-400 text-amber-700 dark:text-amber-300'
							>
								WebSocket Support Needed
							</Badge>
						</div>
					</div>
				</div>
			</div>

			{/* Feature Preview Card */}
			<div className='max-w-2xl mx-auto'>
				<div className='bg-gradient-to-br from-muted/50 to-background rounded-lg border border-border p-8 sm:p-12 text-center'>
					<div className='flex justify-center mb-6'>
						<div className='p-4 bg-orange-100 dark:bg-orange-900/30 rounded-full'>
							<MessageSquare className='w-12 h-12 text-orange-600' />
						</div>
					</div>
					<h2 className='text-2xl font-bold mb-3'>Messaging Coming Soon</h2>
					<p className='text-muted-foreground mb-6 max-w-md mx-auto'>
						We&apos;re building a comprehensive messaging system to help you
						communicate with customers, answer questions, and build lasting
						relationships.
					</p>

					{/* Feature Preview Grid */}
					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 text-left'>
						<div className='bg-card rounded-lg p-4 border border-border'>
							<Mail className='w-6 h-6 text-orange-500 mb-2' />
							<h3 className='font-semibold mb-1'>Direct Messaging</h3>
							<p className='text-sm text-muted-foreground'>
								Chat directly with customers about orders and products
							</p>
						</div>
						<div className='bg-card rounded-lg p-4 border border-border'>
							<Clock className='w-6 h-6 text-orange-500 mb-2' />
							<h3 className='font-semibold mb-1'>Real-time Notifications</h3>
							<p className='text-sm text-muted-foreground'>
								Get instant alerts when customers send you messages
							</p>
						</div>
					</div>

					{/* Endpoints Needed */}
					<div className='mt-8 text-left bg-muted/50 rounded-lg p-4'>
						<h4 className='text-sm font-semibold text-muted-foreground mb-2'>
							Required API Endpoints:
						</h4>
						<ul className='text-sm text-muted-foreground space-y-1 font-mono'>
							<li className='flex items-center gap-2'>
								<span className='w-2 h-2 rounded-full bg-orange-400' />
								GET /seller/conversations
							</li>
							<li className='flex items-center gap-2'>
								<span className='w-2 h-2 rounded-full bg-orange-400' />
								GET /seller/conversations/:id/messages
							</li>
							<li className='flex items-center gap-2'>
								<span className='w-2 h-2 rounded-full bg-orange-400' />
								POST /seller/conversations/:id/messages
							</li>
							<li className='flex items-center gap-2'>
								<span className='w-2 h-2 rounded-full bg-orange-400' />
								WebSocket for real-time updates
							</li>
						</ul>
					</div>

					<p className='mt-6 text-sm text-muted-foreground'>
						Contact the backend team to prioritize messaging API development.
					</p>
				</div>
			</div>
		</div>
	)
}

export default MessagesTab

'use client'

import { MessageSquare, Mail, Clock } from 'lucide-react'

const MessagesTab = () => {
	return (
		<div className='p-6 sm:p-8'>
			<div className='mb-6'>
				<h1 className='text-2xl font-bold'>Messages</h1>
				<p className='text-sm text-muted-foreground mt-1'>
					Communicate with your customers
				</p>
			</div>

			{/* Coming Soon Card */}
			<div className='max-w-2xl mx-auto mt-12'>
				<div className='bg-gradient-to-br from-orange-50 to-background dark:from-orange-950/30 rounded-lg shadow-lg border border-orange-100 dark:border-orange-900/50 p-8 sm:p-12 text-center'>
					<div className='flex justify-center mb-6'>
						<div className='p-4 bg-orange-100 dark:bg-orange-900/30 rounded-full'>
							<MessageSquare className='w-12 h-12 text-orange-600' />
						</div>
					</div>
					<h2 className='text-2xl font-bold mb-3'>Messages Coming Soon</h2>
					<p className='text-muted-foreground mb-6 max-w-md mx-auto'>
						We&apos;re building a comprehensive messaging system to help you
						communicate with customers, answer questions, and build lasting
						relationships.
					</p>

					{/* Feature Preview */}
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

					<div className='mt-8 inline-block px-4 py-2 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-full text-sm font-medium'>
						📅 Estimated Launch: Q1 2026
					</div>
				</div>
			</div>
		</div>
	)
}

export default MessagesTab

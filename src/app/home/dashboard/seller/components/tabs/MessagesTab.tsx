'use client'

import { MessageSquare, Mail, Clock } from 'lucide-react'

const MessagesTab = () => {
	return (
		<div className='p-6 sm:p-8'>
			<div className='mb-6'>
				<h1 className='text-2xl font-bold text-gray-800'>Messages</h1>
				<p className='text-sm text-gray-500 mt-1'>
					Communicate with your customers
				</p>
			</div>

			{/* Coming Soon Card */}
			<div className='max-w-2xl mx-auto mt-12'>
				<div className='bg-gradient-to-br from-orange-50 to-white rounded-2xl shadow-lg border border-orange-100 p-8 sm:p-12 text-center'>
					<div className='flex justify-center mb-6'>
						<div className='p-4 bg-orange-100 rounded-full'>
							<MessageSquare className='w-12 h-12 text-orange-600' />
						</div>
					</div>
					<h2 className='text-2xl font-bold text-gray-800 mb-3'>
						Messages Coming Soon
					</h2>
					<p className='text-gray-600 mb-6 max-w-md mx-auto'>
						We&apos;re building a comprehensive messaging system to help you
						communicate with customers, answer questions, and build lasting
						relationships.
					</p>

					{/* Feature Preview */}
					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 text-left'>
						<div className='bg-white rounded-lg p-4 border border-gray-100'>
							<Mail className='w-6 h-6 text-orange-500 mb-2' />
							<h3 className='font-semibold text-gray-800 mb-1'>
								Direct Messaging
							</h3>
							<p className='text-sm text-gray-600'>
								Chat directly with customers about orders and products
							</p>
						</div>
						<div className='bg-white rounded-lg p-4 border border-gray-100'>
							<Clock className='w-6 h-6 text-orange-500 mb-2' />
							<h3 className='font-semibold text-gray-800 mb-1'>
								Real-time Notifications
							</h3>
							<p className='text-sm text-gray-600'>
								Get instant alerts when customers send you messages
							</p>
						</div>
					</div>

					<div className='mt-8 inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium'>
						📅 Estimated Launch: Q1 2026
					</div>
				</div>
			</div>
		</div>
	)
}

export default MessagesTab

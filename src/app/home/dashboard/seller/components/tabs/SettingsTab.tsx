'use client'

import { Settings, Bell, Lock, CreditCard, Store } from 'lucide-react'

const SettingsTab = () => {
	return (
		<div className='p-6 sm:p-8'>
			<div className='mb-6'>
				<h1 className='text-2xl font-bold text-gray-800'>Settings</h1>
				<p className='text-sm text-gray-500 mt-1'>
					Manage your seller account preferences
				</p>
			</div>

			{/* Coming Soon Card */}
			<div className='max-w-2xl mx-auto mt-12'>
				<div className='bg-gradient-to-br from-orange-50 to-white rounded-2xl shadow-lg border border-orange-100 p-8 sm:p-12 text-center'>
					<div className='flex justify-center mb-6'>
						<div className='p-4 bg-orange-100 rounded-full'>
							<Settings className='w-12 h-12 text-orange-600' />
						</div>
					</div>
					<h2 className='text-2xl font-bold text-gray-800 mb-3'>
						Advanced Settings Coming Soon
					</h2>
					<p className='text-gray-600 mb-6 max-w-md mx-auto'>
						We&apos;re developing a comprehensive settings dashboard where you
						can customize your seller experience, manage notifications, payment
						methods, and more.
					</p>

					{/* Feature Preview Grid */}
					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 text-left'>
						<div className='bg-white rounded-lg p-4 border border-gray-100'>
							<Store className='w-6 h-6 text-orange-500 mb-2' />
							<h3 className='font-semibold text-gray-800 mb-1'>
								Shop Preferences
							</h3>
							<p className='text-sm text-gray-600'>
								Customize your shop name, description, and branding
							</p>
						</div>
						<div className='bg-white rounded-lg p-4 border border-gray-100'>
							<Bell className='w-6 h-6 text-orange-500 mb-2' />
							<h3 className='font-semibold text-gray-800 mb-1'>
								Notification Settings
							</h3>
							<p className='text-sm text-gray-600'>
								Control email and push notifications for orders and messages
							</p>
						</div>
						<div className='bg-white rounded-lg p-4 border border-gray-100'>
							<CreditCard className='w-6 h-6 text-orange-500 mb-2' />
							<h3 className='font-semibold text-gray-800 mb-1'>
								Payment Methods
							</h3>
							<p className='text-sm text-gray-600'>
								Add and manage your payout bank accounts and methods
							</p>
						</div>
						<div className='bg-white rounded-lg p-4 border border-gray-100'>
							<Lock className='w-6 h-6 text-orange-500 mb-2' />
							<h3 className='font-semibold text-gray-800 mb-1'>
								Security & Privacy
							</h3>
							<p className='text-sm text-gray-600'>
								Update password, enable 2FA, and manage privacy settings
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

export default SettingsTab

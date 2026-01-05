'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AlertTriangle, Lock, Shield, Clock } from 'lucide-react'

const ComingSoonBadge = () => (
	<span className='inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-700 rounded-full'>
		<Clock className='w-3 h-3' />
		Coming Soon
	</span>
)

const SecureTab = () => {
	return (
		<section className='flex flex-col gap-8 p-4 md:p-6 max-w-6xl mx-auto'>
			{/* Header */}
			<div className='flex flex-col gap-2 items-center md:items-start'>
				<div className='flex items-center gap-3'>
					<div className='p-2 bg-neutral-100 rounded-lg'>
						<Shield className='w-5 h-5 text-neutral-700' />
					</div>
					<h1 className='text-2xl font-bold text-neutral-800 tracking-tight'>
						Account Security
					</h1>
				</div>
				<p className='text-neutral-600 text-sm text-center md:text-left'>
					Manage your password, two-factor authentication, and account settings
				</p>
				<div className='w-full h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent mt-2'></div>
			</div>

			{/* Grid Layout */}
			<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
				{/* Full-width Change Password */}
				<Card className='border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300 md:col-span-2 opacity-60'>
					<CardContent className='p-6 md:p-8'>
						<div className='flex items-center justify-between mb-4'>
							<h2 className='text-lg font-semibold text-neutral-800 flex items-center gap-2'>
								<Lock className='w-5 h-5' />
								Change Password
							</h2>
							<ComingSoonBadge />
						</div>

						<div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6'>
							<div className='flex flex-col gap-3'>
								<Label className='text-neutral-500'>Current Password</Label>
								<Input
									type='password'
									placeholder='••••••••'
									className='h-11'
									disabled
								/>
							</div>
							<div className='flex flex-col gap-3'>
								<Label className='text-neutral-500'>New Password</Label>
								<Input
									type='password'
									placeholder='••••••••'
									className='h-11'
									disabled
								/>
							</div>
							<div className='flex flex-col gap-3 md:col-span-2'>
								<Label className='text-neutral-500'>Confirm New Password</Label>
								<Input
									type='password'
									placeholder='••••••••'
									className='h-11'
									disabled
								/>
							</div>
						</div>

						<div className='pt-6 mt-4 border-t border-neutral-100 flex flex-col sm:flex-row gap-3'>
							<Button
								disabled
								className='bg-neutral-400 cursor-not-allowed text-white font-medium rounded-lg shadow-md px-6 py-2.5'
							>
								Update Password
							</Button>
							<p className='text-xs text-neutral-500 self-center'>
								Use &quot;Forgot Password&quot; on the login page to reset your password
							</p>
						</div>
					</CardContent>
				</Card>

				{/* Two-Factor Authentication */}
				<Card className='border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300 opacity-60'>
					<CardContent className='p-6 md:p-8'>
						<div className='flex items-center justify-between mb-4'>
							<h2 className='text-lg font-semibold text-neutral-800 flex items-center gap-2'>
								<Shield className='w-5 h-5' />
								Two-Factor Authentication
							</h2>
							<ComingSoonBadge />
						</div>
						<p className='text-neutral-500 mb-4'>
							Add an extra layer of security to your account.
						</p>
						<div className='flex items-center gap-3 opacity-50'>
							<input type='checkbox' id='enable2fa' className='h-5 w-5' disabled />
							<label
								htmlFor='enable2fa'
								className='font-medium text-neutral-500'
							>
								Enable Two-Factor Authentication
							</label>
						</div>
						<div className='pt-6'>
							<Button
								disabled
								className='bg-neutral-400 cursor-not-allowed text-white font-medium rounded-lg shadow-md px-6 py-2.5'
							>
								Save Settings
							</Button>
						</div>
					</CardContent>
				</Card>

				{/* Delete Account */}
				<Card className='border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300 opacity-60'>
					<CardContent className='p-6 md:p-8'>
						<div className='flex items-center justify-between mb-4'>
							<h2 className='text-lg font-semibold text-red-400 flex items-center gap-2'>
								<AlertTriangle className='w-5 h-5' />
								Delete Account
							</h2>
							<ComingSoonBadge />
						</div>
						<p className='text-neutral-500 mb-4'>
							Account deletion will be available in a future update.
							Contact support if you need immediate assistance.
						</p>
						<Button
							disabled
							className='bg-red-300 cursor-not-allowed text-white font-medium rounded-lg shadow-md px-6 py-2.5'
						>
							Delete Account
						</Button>
					</CardContent>
				</Card>
			</div>

			<div className='text-center text-sm text-neutral-400 pt-4'>
				Security features are being developed. Check back soon!
			</div>
		</section>
	)
}

export default SecureTab

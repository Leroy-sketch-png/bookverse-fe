'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AlertTriangle, Lock, Shield } from 'lucide-react'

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
				<Card className='border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300 md:col-span-2'>
					<CardContent className='p-6 md:p-8'>
						<h2 className='text-lg font-semibold text-neutral-800 mb-4 flex items-center gap-2'>
							<Lock className='w-5 h-5' />
							Change Password
						</h2>

						<div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6'>
							<div className='flex flex-col gap-3'>
								<Label>Current Password</Label>
								<Input
									type='password'
									placeholder='••••••••'
									className='h-11'
								/>
							</div>
							<div className='flex flex-col gap-3'>
								<Label>New Password</Label>
								<Input
									type='password'
									placeholder='••••••••'
									className='h-11'
								/>
							</div>
							<div className='flex flex-col gap-3 md:col-span-2'>
								<Label>Confirm New Password</Label>
								<Input
									type='password'
									placeholder='••••••••'
									className='h-11'
								/>
							</div>
						</div>

						<div className='pt-6 mt-4 border-t border-neutral-100 flex flex-col sm:flex-row gap-3'>
							<Button className='bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg shadow-md transition-all duration-300 px-6 py-2.5'>
								Update Password
							</Button>
						</div>
					</CardContent>
				</Card>

				{/* Two-Factor Authentication */}
				<Card className='border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300'>
					<CardContent className='p-6 md:p-8'>
						<h2 className='text-lg font-semibold text-neutral-800 mb-4 flex items-center gap-2'>
							<Shield className='w-5 h-5' />
							Two-Factor Authentication
						</h2>
						<p className='text-neutral-600 mb-4'>
							Add an extra layer of security to your account.
						</p>
						<div className='flex items-center gap-3'>
							<input type='checkbox' id='enable2fa' className='h-5 w-5' />
							<label
								htmlFor='enable2fa'
								className='font-medium text-neutral-800'
							>
								Enable Two-Factor Authentication
							</label>
						</div>
						<div className='pt-6'>
							<Button className='bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg shadow-md transition-all duration-300 px-6 py-2.5'>
								Save Settings
							</Button>
						</div>
					</CardContent>
				</Card>

				{/* Delete Account */}
				<Card className='border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300'>
					<CardContent className='p-6 md:p-8'>
						<h2 className='text-lg font-semibold text-red-600 mb-4 flex items-center gap-2'>
							<AlertTriangle className='w-5 h-5' />
							Delete Account
						</h2>
						<p className='text-neutral-600 mb-4'>
							Warning: Deleting your account is permanent and cannot be undone.
						</p>
						<Button className='bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow-md transition-all duration-300 px-6 py-2.5'>
							Delete Account
						</Button>
					</CardContent>
				</Card>
			</div>

			<div className='text-center text-sm text-neutral-500 pt-4'>
				Last updated: January 4, 2026
			</div>
		</section>
	)
}

export default SecureTab

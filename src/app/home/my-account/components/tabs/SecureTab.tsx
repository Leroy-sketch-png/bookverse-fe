'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lock, Shield, AlertTriangle, KeyRound, Smartphone, Trash2 } from 'lucide-react'
import Link from 'next/link'
import routes from '@/configs/routes'

const FeatureCard = ({
	icon: Icon,
	title,
	description,
	status,
	variant = 'default',
}: {
	icon: React.ElementType
	title: string
	description: string
	status: 'available' | 'planned'
	variant?: 'default' | 'danger'
}) => (
	<Card className={`border shadow-sm ${variant === 'danger' ? 'border-red-100' : 'border-neutral-200'}`}>
		<CardContent className='p-6'>
			<div className='flex items-start gap-4'>
				<div className={`p-3 rounded-xl ${variant === 'danger' ? 'bg-red-50' : 'bg-neutral-100'}`}>
					<Icon className={`w-5 h-5 ${variant === 'danger' ? 'text-red-500' : 'text-neutral-600'}`} />
				</div>
				<div className='flex-1'>
					<div className='flex items-center justify-between mb-1'>
						<h3 className={`font-semibold ${variant === 'danger' ? 'text-red-600' : 'text-neutral-800'}`}>
							{title}
						</h3>
						<span
							className={`text-xs font-medium px-2 py-0.5 rounded-full ${
								status === 'available'
									? 'bg-emerald-100 text-emerald-700'
									: 'bg-neutral-100 text-neutral-500'
							}`}
						>
							{status === 'available' ? 'Available' : 'Planned'}
						</span>
					</div>
					<p className='text-sm text-neutral-500'>{description}</p>
				</div>
			</div>
		</CardContent>
	</Card>
)

const SecureTab = () => {
	return (
		<section className='flex flex-col gap-8 p-4 md:p-6 max-w-4xl mx-auto'>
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
					Manage your password and account security settings
				</p>
				<div className='w-full h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent mt-2'></div>
			</div>

			{/* Password Reset - The REAL action */}
			<Card className='border-2 border-emerald-200 bg-gradient-to-br from-emerald-50/50 to-white shadow-sm'>
				<CardContent className='p-6 md:p-8'>
					<div className='flex items-start gap-4'>
						<div className='p-3 bg-emerald-100 rounded-xl'>
							<KeyRound className='w-6 h-6 text-emerald-600' />
						</div>
						<div className='flex-1'>
							<h2 className='text-lg font-semibold text-neutral-800 mb-1'>
								Need to Change Your Password?
							</h2>
							<p className='text-neutral-600 mb-4'>
								For security, password changes go through our secure email verification flow.
								Click below to receive a password reset link.
							</p>
							<Link href={routes.forgotPassword}>
								<Button className='bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow-md px-6 py-2.5'>
									<Lock className='w-4 h-4 mr-2' />
									Reset Password via Email
								</Button>
							</Link>
						</div>
					</div>
				</CardContent>
			</Card>

			{/* Feature Roadmap */}
			<div>
				<h2 className='text-lg font-semibold text-neutral-700 mb-4 flex items-center gap-2'>
					<Shield className='w-5 h-5' />
					Security Features
				</h2>
				<div className='grid gap-4'>
					<FeatureCard
						icon={Smartphone}
						title='Two-Factor Authentication'
						description='Add an extra layer of protection with SMS or authenticator app verification. Coming in a future update.'
						status='planned'
					/>
					<FeatureCard
						icon={Trash2}
						title='Delete Account'
						description='Permanently delete your account and all associated data. Contact support for immediate assistance.'
						status='planned'
						variant='danger'
					/>
				</div>
			</div>

			{/* Support Note */}
			<div className='text-center text-sm text-neutral-500 pt-4 border-t border-neutral-100'>
				<p>
					Need immediate help with account security?{' '}
					<a href='mailto:support@bookverse.com' className='text-emerald-600 hover:underline font-medium'>
						Contact Support
					</a>
				</p>
			</div>
		</section>
	)
}

export default SecureTab
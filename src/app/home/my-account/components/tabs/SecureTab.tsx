'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useChangePassword } from '@/hooks'
import { AuthChangePasswordRequest } from '@/lib/@types'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle, Eye, EyeOff, Lock, Shield, Smartphone, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// ─────────────────────────────────────────────────────────────────────────────
// Validation Schema
// ─────────────────────────────────────────────────────────────────────────────

const passwordSchema = z
	.object({
		currentPassword: z.string().min(1, 'Current password is required'),
		newPassword: z
			.string()
			.min(8, 'Password must be at least 8 characters')
			.regex(/[A-Z]/, 'Must contain at least one uppercase letter')
			.regex(/[0-9]/, 'Must contain at least one number')
			.regex(/[^A-Za-z0-9]/, 'Must contain at least one special character'),
		confirmPassword: z.string().min(1, 'Please confirm your password'),
	})
	.refine(data => data.newPassword === data.confirmPassword, {
		message: 'Passwords do not match',
		path: ['confirmPassword'],
	})

type PasswordFormData = z.infer<typeof passwordSchema>

// ─────────────────────────────────────────────────────────────────────────────
// Feature Card Component
// ─────────────────────────────────────────────────────────────────────────────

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
		<CardContent className='p-5'>
			<div className='flex items-start gap-3'>
				<div className={`p-2.5 rounded-lg ${variant === 'danger' ? 'bg-red-50' : 'bg-neutral-100'}`}>
					<Icon className={`w-4 h-4 ${variant === 'danger' ? 'text-red-500' : 'text-neutral-600'}`} />
				</div>
				<div className='flex-1'>
					<div className='flex items-center justify-between mb-0.5'>
						<h3 className={`font-medium text-sm ${variant === 'danger' ? 'text-red-600' : 'text-neutral-800'}`}>
							{title}
						</h3>
						<span
							className={`text-xs px-2 py-0.5 rounded-full ${
								status === 'available'
									? 'bg-emerald-100 text-emerald-700'
									: 'bg-neutral-100 text-neutral-400'
							}`}
						>
							{status === 'available' ? 'Available' : 'Planned'}
						</span>
					</div>
					<p className='text-xs text-neutral-500'>{description}</p>
				</div>
			</div>
		</CardContent>
	</Card>
)

// ─────────────────────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────────────────────

const SecureTab = () => {
	const [showCurrentPassword, setShowCurrentPassword] = useState(false)
	const [showNewPassword, setShowNewPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)

	const { mutate: changePassword, isPending, isSuccess, reset: resetMutation } = useChangePassword()

	const {
		register,
		handleSubmit,
		reset: resetForm,
		formState: { errors },
	} = useForm<PasswordFormData>({
		resolver: zodResolver(passwordSchema),
	})

	const onSubmit = (data: PasswordFormData) => {
		const request: AuthChangePasswordRequest = {
			currentPassword: data.currentPassword,
			newPassword: data.newPassword,
		}
		changePassword(request, {
			onSuccess: () => {
				resetForm()
				// Reset success state after 5 seconds
				setTimeout(() => resetMutation(), 5000)
			},
		})
	}

	return (
		<section className='flex flex-col gap-8 p-4 md:p-6 max-w-4xl mx-auto'>
			{/* Header */}
			<div className='flex flex-col gap-2 items-center md:items-start'>
				<div className='flex items-center gap-3'>
					<div className='p-2 bg-neutral-100 rounded-lg'>
						<Shield className='w-5 h-5 text-neutral-700' />
					</div>
					<h1 className='text-2xl font-bold text-neutral-800 tracking-tight'>Account Security</h1>
				</div>
				<p className='text-neutral-600 text-sm text-center md:text-left'>
					Manage your password and account security settings
				</p>
				<div className='w-full h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent mt-2'></div>
			</div>

			{/* Password Change Form - THE REAL THING */}
			<Card className='border border-neutral-200 shadow-sm'>
				<CardContent className='p-6 md:p-8'>
					<div className='flex items-center gap-3 mb-6'>
						<div className='p-2.5 bg-neutral-100 rounded-lg'>
							<Lock className='w-5 h-5 text-neutral-700' />
						</div>
						<div>
							<h2 className='text-lg font-semibold text-neutral-800'>Change Password</h2>
							<p className='text-sm text-neutral-500'>Update your password to keep your account secure</p>
						</div>
					</div>

					{isSuccess ? (
						<div className='flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-lg'>
							<CheckCircle className='w-5 h-5 text-emerald-600' />
							<p className='text-emerald-700 font-medium'>Password changed successfully!</p>
						</div>
					) : (
						<form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
							{/* Current Password */}
							<div className='space-y-2'>
								<Label htmlFor='currentPassword' className='text-neutral-700'>
									Current Password
								</Label>
								<div className='relative'>
									<Input
										id='currentPassword'
										type={showCurrentPassword ? 'text' : 'password'}
										placeholder='Enter your current password'
										className={`h-11 pr-10 ${errors.currentPassword ? 'border-red-500' : ''}`}
										{...register('currentPassword')}
									/>
									<button
										type='button'
										onClick={() => setShowCurrentPassword(!showCurrentPassword)}
										className='absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600'
									>
										{showCurrentPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
									</button>
								</div>
								{errors.currentPassword && (
									<p className='text-sm text-red-500'>{errors.currentPassword.message}</p>
								)}
							</div>

							{/* New Password */}
							<div className='space-y-2'>
								<Label htmlFor='newPassword' className='text-neutral-700'>
									New Password
								</Label>
								<div className='relative'>
									<Input
										id='newPassword'
										type={showNewPassword ? 'text' : 'password'}
										placeholder='Enter your new password'
										className={`h-11 pr-10 ${errors.newPassword ? 'border-red-500' : ''}`}
										{...register('newPassword')}
									/>
									<button
										type='button'
										onClick={() => setShowNewPassword(!showNewPassword)}
										className='absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600'
									>
										{showNewPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
									</button>
								</div>
								{errors.newPassword && <p className='text-sm text-red-500'>{errors.newPassword.message}</p>}
								<p className='text-xs text-neutral-400'>
									Min 8 characters with uppercase, number, and special character
								</p>
							</div>

							{/* Confirm Password */}
							<div className='space-y-2'>
								<Label htmlFor='confirmPassword' className='text-neutral-700'>
									Confirm New Password
								</Label>
								<div className='relative'>
									<Input
										id='confirmPassword'
										type={showConfirmPassword ? 'text' : 'password'}
										placeholder='Confirm your new password'
										className={`h-11 pr-10 ${errors.confirmPassword ? 'border-red-500' : ''}`}
										{...register('confirmPassword')}
									/>
									<button
										type='button'
										onClick={() => setShowConfirmPassword(!showConfirmPassword)}
										className='absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600'
									>
										{showConfirmPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
									</button>
								</div>
								{errors.confirmPassword && (
									<p className='text-sm text-red-500'>{errors.confirmPassword.message}</p>
								)}
							</div>

							{/* Submit Button */}
							<div className='pt-2'>
								<Button
									type='submit'
									disabled={isPending}
									className='bg-neutral-900 hover:bg-neutral-800 text-white font-medium rounded-lg px-6 py-2.5 w-full sm:w-auto'
								>
									{isPending ? (
										<>
											<span className='animate-spin mr-2'>⏳</span>
											Updating...
										</>
									) : (
										<>
											<Lock className='w-4 h-4 mr-2' />
											Update Password
										</>
									)}
								</Button>
							</div>
						</form>
					)}
				</CardContent>
			</Card>

			{/* Future Features - Honest Roadmap */}
			<div>
				<h2 className='text-sm font-medium text-neutral-500 mb-3 uppercase tracking-wide'>Coming Soon</h2>
				<div className='grid gap-3'>
					<FeatureCard
						icon={Smartphone}
						title='Two-Factor Authentication'
						description='Add extra protection with authenticator app verification.'
						status='planned'
					/>
					<FeatureCard
						icon={Trash2}
						title='Delete Account'
						description='Permanently delete your account. Contact support for assistance.'
						status='planned'
						variant='danger'
					/>
				</div>
			</div>
		</section>
	)
}

export default SecureTab
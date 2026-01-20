'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import routes from '@/configs/routes'
import { useChangePassword } from '@/hooks'
import { AuthChangePasswordRequest } from '@/lib/@types'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle, Eye, EyeOff, Loader2, Lock } from 'lucide-react'
import Link from 'next/link'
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
// Password Strength Indicator
// ─────────────────────────────────────────────────────────────────────────────

const getPasswordStrength = (password: string): { score: number; label: string; color: string } => {
	let score = 0
	if (password.length >= 8) score++
	if (password.length >= 12) score++
	if (/[A-Z]/.test(password)) score++
	if (/[0-9]/.test(password)) score++
	if (/[^A-Za-z0-9]/.test(password)) score++

	if (score <= 2) return { score, label: 'Weak', color: 'bg-red-500' }
	if (score <= 3) return { score, label: 'Fair', color: 'bg-yellow-500' }
	if (score <= 4) return { score, label: 'Good', color: 'bg-emerald-400' }
	return { score, label: 'Strong', color: 'bg-emerald-600' }
}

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
		watch,
	} = useForm<PasswordFormData>({
		resolver: zodResolver(passwordSchema),
	})

	// Watch password for strength indicator
	const watchedPassword = watch('newPassword', '')
	const passwordStrength = getPasswordStrength(watchedPassword || '')

	const onSubmit = (data: PasswordFormData) => {
		const request: AuthChangePasswordRequest = {
			currentPassword: data.currentPassword,
			newPassword: data.newPassword,
		}
		changePassword(request, {
			onSuccess: () => {
				resetForm()
			},
		})
	}

	return (
		<section className='flex flex-col gap-6 p-4 md:p-6 max-w-2xl mx-auto'>
			{/* Header - Simplified */}
			<div>
				<h1 className='text-xl font-semibold text-neutral-800'>Change Password</h1>
				<p className='text-neutral-500 text-sm mt-1'>
					Keep your account secure by updating your password regularly
				</p>
			</div>

			{/* Success State */}
			{isSuccess ? (
				<Card className='border-2 border-emerald-200 bg-emerald-50/50'>
					<CardContent className='p-6'>
						<div className='flex items-center gap-4'>
							<div className='p-3 bg-emerald-100 rounded-full'>
								<CheckCircle className='w-6 h-6 text-emerald-600' />
							</div>
							<div>
								<h2 className='text-lg font-semibold text-emerald-800'>Password Updated!</h2>
								<p className='text-emerald-700 text-sm'>
									Your password has been changed successfully. Use your new password next time you sign in.
								</p>
							</div>
						</div>
						<Button
							onClick={() => resetMutation()}
							variant='outline'
							className='mt-4 border-emerald-300 text-emerald-700 hover:bg-emerald-100'
						>
							Change Again
						</Button>
					</CardContent>
				</Card>
			) : (
				<Card className='border border-neutral-200 shadow-sm'>
					<CardContent className='p-6'>
						<form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
							{/* Current Password */}
							<div className='space-y-2'>
								<div className='flex items-center justify-between'>
									<Label htmlFor='currentPassword' className='text-neutral-700'>
										Current Password
									</Label>
									<Link
										href={routes.forgetPassword}
										className='text-xs text-copper hover:text-copper/80 hover:underline'
									>
										Forgot password?
									</Link>
								</div>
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
										aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
									>
										{showCurrentPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
									</button>
								</div>
								{errors.currentPassword && (
									<p className='text-sm text-red-500'>{errors.currentPassword.message}</p>
								)}
							</div>

							{/* New Password with Strength Indicator */}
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
										aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
									>
										{showNewPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
									</button>
								</div>
								{/* Password Strength Indicator */}
								{watchedPassword && (
									<div className='space-y-1.5'>
										<div className='flex gap-1'>
											{[1, 2, 3, 4, 5].map(i => (
												<div
													key={i}
													className={`h-1 flex-1 rounded-full transition-colors ${
														i <= passwordStrength.score ? passwordStrength.color : 'bg-neutral-200'
													}`}
												/>
											))}
										</div>
										<p className={`text-xs ${passwordStrength.score <= 2 ? 'text-red-500' : passwordStrength.score <= 3 ? 'text-yellow-600' : 'text-emerald-600'}`}>
											Password strength: {passwordStrength.label}
										</p>
									</div>
								)}
								{errors.newPassword && <p className='text-sm text-red-500'>{errors.newPassword.message}</p>}
								{!watchedPassword && (
									<p className='text-xs text-neutral-400'>
										Min 8 characters with uppercase, number, and special character
									</p>
								)}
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
										aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
									>
										{showConfirmPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
									</button>
								</div>
								{errors.confirmPassword && (
									<p className='text-sm text-red-500'>{errors.confirmPassword.message}</p>
								)}
							</div>

							{/* Submit Button */}
							<div className='pt-3'>
								<Button
									type='submit'
									disabled={isPending}
									className='bg-neutral-900 hover:bg-neutral-800 text-white font-medium rounded-lg px-6 py-2.5 w-full sm:w-auto'
								>
									{isPending ? (
										<>
											<Loader2 className='w-4 h-4 mr-2 animate-spin' />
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
					</CardContent>
				</Card>
			)}
		</section>
	)
}

export default SecureTab
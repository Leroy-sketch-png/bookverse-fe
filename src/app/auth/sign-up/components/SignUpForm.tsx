'use client'
import { Button } from '@/components/ui/button'
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { LoadingButton } from '@/components/ui/loading-button'
import { PasswordInput } from '@/components/ui/password-input'
import routes from '@/configs/routes'
import { useSignUp } from '@/hooks'
import { encryptPayload, cn } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { omit } from 'lodash'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { useMemo } from 'react'
import z from 'zod'

/**
 * Password strength calculator
 */
function getPasswordStrength(password: string): { score: number; label: string; color: string } {
	let score = 0
	if (password.length >= 8) score++
	if (password.length >= 12) score++
	if (/[a-z]/.test(password)) score++
	if (/[A-Z]/.test(password)) score++
	if (/\d/.test(password)) score++
	if (/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) score++
	
	if (score <= 2) return { score, label: 'Weak', color: 'bg-red-500' }
	if (score <= 4) return { score, label: 'Fair', color: 'bg-amber-500' }
	if (score <= 5) return { score, label: 'Good', color: 'bg-forest' }
	return { score, label: 'Strong', color: 'bg-forest' }
}

/**
 * P0 Security Fix #4 & #9: Strong password and username validation.
 * Matches backend validation exactly.
 */
const formSchema = z
	.object({
		email: z.email('Invalid email.'),
		// P0 #4: Strong password requirements
		password: z
			.string()
			.min(1, "Password can't be empty.")
			.min(8, 'Password must be at least 8 characters.')
			.regex(
				/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]).{8,}$/,
				'Password must contain uppercase, lowercase, number, and special character'
			),
		confirmPassword: z.string().min(1, "Confirm password can't be empty."),
		// P0 #9: Username validation - alphanumeric + underscore only
		username: z
			.string()
			.min(1, "Username can't be empty.")
			.min(3, 'Username must be at least 3 characters.')
			.max(50, 'Username must not exceed 50 characters.')
			.regex(
				/^[a-zA-Z0-9_]+$/,
				'Username can only contain letters, numbers, and underscores'
			),
	})
	.refine(data => data.password === data.confirmPassword, {
		message: 'Password do not match',
		path: ['confirmPassword'],
	})

const SignUpForm = () => {
	const router = useRouter()
	const { mutate, isPending } = useSignUp()
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: '',
			password: '',
			confirmPassword: '',
			username: '',
		},
	})

	function onSubmit(values: z.infer<typeof formSchema>) {
		mutate(omit(values, ['confirmPassword']), {
			onSuccess: (data, variables) => {
				const token = encryptPayload({
					email: variables.email,
					username: variables.username,
				})
				router.push(`${routes.verifyOtp}?token=${encodeURIComponent(token)}`)
			},
		})
	}

	return (
		<>
			<div className='md:mb-8 mb-6 flex flex-col items-center just-center text-center'>
				<h1 className='text-2xl font-bold'>Get Started</h1>
				<p className='md:text-sm text-xs text-parchment0'>
					Create account and enjoy your hobby.
				</p>
			</div>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<div className='space-y-4'>
						<FormField
							control={form.control}
							name='email'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Email</FormLabel>
									<FormControl>
										<Input
											placeholder='example@gmail.com'
											autoFocus
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='username'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Username</FormLabel>
									<FormControl>
										<Input placeholder='johndoe' {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='password'
							render={({ field }) => {
								const strength = getPasswordStrength(field.value || '')
								return (
									<FormItem>
										<FormLabel>Password</FormLabel>
										<FormControl>
											<PasswordInput autoComplete='new-password' {...field} />
										</FormControl>
										{field.value && (
											<div className='mt-2 space-y-1'>
												<div className='flex gap-1'>
													{[1, 2, 3, 4, 5, 6].map((i) => (
														<div
															key={i}
															className={cn(
																'h-1.5 flex-1 rounded-full transition-colors',
																i <= strength.score ? strength.color : 'bg-gray-200'
															)}
														/>
													))}
												</div>
												<p className={cn(
													'text-xs',
													strength.score <= 2 ? 'text-red-600' : 
													strength.score <= 4 ? 'text-amber-600' : 'text-forest'
												)}>
													{strength.label}
												</p>
											</div>
										)}
										<FormMessage />
									</FormItem>
								)
							}}
						/>
						<FormField
							control={form.control}
							name='confirmPassword'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Confirm Password</FormLabel>
									<FormControl>
										<PasswordInput autoComplete='new-password' {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
					{isPending ? (
						<LoadingButton text='Please wait...' className='w-full mt-8' />
					) : (
						<Button
							className='w-full mt-8 cursor-pointer 
							bg-gold hover:bg-gold/90 text-charcoal'
							size='lg'
						>
							Sign Up
						</Button>
					)}
				</form>
			</Form>
		</>
	)
}

export default SignUpForm

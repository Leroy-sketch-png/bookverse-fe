'use client'
import Alignment from '@/components/ui/alignment'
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
import { useSignIn } from '@/hooks'
import { useFormShortcut } from '@/hooks/use-form-shortcut'
import { encryptPayload } from '@/lib/utils'
import { useAppStore } from '@/store/appStore'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import z from 'zod'

const formSchema = z.object({
	emailOrUsername: z.string().min(1, `Email or username can't be empty.`),
	password: z.string().min(1, `Password can't be empty.`),
})

const LoginForm = () => {
	const { mutate, isPending } = useSignIn()
	const router = useRouter()
	
	/**
	 * Journey 3 P1 Fix: Pre-fill email after OTP verification.
	 * emailOtpVerified contains the email from signup flow.
	 * Clear it after use to prevent stale data.
	 */
	const { emailOtpVerified, clearEmailOtpVerified, hasHydrated } = useAppStore()
	
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			emailOrUsername: '',
			password: '',
		},
	})
	
	// Pre-fill email after store hydration
	useEffect(() => {
		if (hasHydrated && emailOtpVerified && !form.getValues('emailOrUsername')) {
			form.setValue('emailOrUsername', emailOtpVerified)
		}
	}, [hasHydrated, emailOtpVerified, form])
	
	const emailOrUsername = form.getValues('emailOrUsername')

	function onSubmit(values: z.infer<typeof formSchema>) {
		mutate(values, {
			onSuccess: () => {
				// Clear the pre-filled email from signup flow
				clearEmailOtpVerified()
				
				toast.success('Login successful!', {
					position: 'bottom-right',
				})
				// Check for redirect after login (e.g., from checkout)
				const redirectUrl = sessionStorage.getItem('redirectAfterLogin')
				if (redirectUrl) {
					sessionStorage.removeItem('redirectAfterLogin')
					router.push(redirectUrl)
				} else {
					router.push(routes.dashboard)
				}
			},
		})
	}

	const handleForgotPassword = () => {
		const token = encryptPayload({
			emailOrUsername,
		})
		router.push(`${routes.forgetPassword}/?token=${encodeURIComponent(token)}`)
	}

	// Keyboard shortcut: Ctrl+Enter to login
	const { handleKeyDown } = useFormShortcut(() => form.handleSubmit(onSubmit)())

	return (
		<>
			<div className='md:mb-8 mb-6 flex flex-col items-center justify-center text-center'>
				<h1 className='text-2xl font-bold'>Welcome to Bookverse</h1>
				<p className='md:text-sm text-xs text-walnut'>
					Sign in to access your account.
				</p>
			</div>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} onKeyDown={handleKeyDown}>
					<div className='space-y-4'>
						<FormField
							control={form.control}
							name='emailOrUsername'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='text-black'>Email/Username</FormLabel>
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
							name='password'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Password</FormLabel>
									<FormControl>
									<PasswordInput autoComplete='current-password' {...field} />
									</FormControl>
									<FormMessage />
									<Alignment align='right'>
										<p
											onClick={handleForgotPassword}
											className='text-copper font-medium
											hover:underline text-xs cursor-pointer'
										>
											Forgot Password?
										</p>
									</Alignment>
								</FormItem>
							)}
						/>
					</div>
					{isPending ? (
						<LoadingButton text='Please wait...' className='w-full mt-8' />
					) : (
						<Button
							type='submit'
							className='w-full mt-8 cursor-pointer 
							bg-gold hover:bg-gold/90 text-charcoal'
							size='lg'
						>
							Sign In
						</Button>
					)}
				</form>
			</Form>
		</>
	)
}

export default LoginForm

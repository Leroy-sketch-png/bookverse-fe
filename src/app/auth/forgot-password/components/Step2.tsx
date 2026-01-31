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
import Loader from '@/components/ui/loader'
import { PasswordInput } from '@/components/ui/password-input'
import patterns from '@/configs/patterns'
import routes from '@/configs/routes'
import { resetPassword, requestForgotPasswordOtp } from '@/services'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { useCountdown } from 'usehooks-ts'
import { z } from 'zod'

/**
 * Contextual error handler for password reset flow
 */
function handleResetError(error: unknown) {
	const axiosError = error as AxiosError<{ message?: string }>
	const status = axiosError.response?.status
	const backendMessage = axiosError.response?.data?.message?.toLowerCase() || ''
	
	if (backendMessage.includes('otp') && backendMessage.includes('expired')) {
		toast.error('Your OTP has expired. Please request a new code.', { position: 'bottom-right' })
	} else if (backendMessage.includes('otp') || backendMessage.includes('invalid')) {
		toast.error('Invalid OTP code. Please check and try again.', { position: 'bottom-right' })
	} else if (status === 404) {
		toast.error('No account found with this email.', { position: 'bottom-right' })
	} else if (status === 429) {
		toast.error('Too many attempts. Please wait and try again.', { position: 'bottom-right' })
	} else {
		toast.error('Failed to reset password. Please try again.', { position: 'bottom-right' })
	}
}

/**
 * P0 Security Fix #4: Strong password validation matching backend requirements.
 */
const formSchema = z
	.object({
		newPassword: z
			.string()
			.min(1, 'Password cannot be empty.')
			.min(8, 'Password must be at least 8 characters long.')
			.regex(
				/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]).{8,}$/,
				'Password must contain uppercase, lowercase, number, and special character'
			),
		otpCode: z
			.string()
			.min(1, 'OTP code cannot be empty.')
			.regex(patterns.otpCode, 'Invalid OTP code.'),
		confirmNewPassword: z.string().min(1, 'Confirm password cannot be empty.'),
	})
	.refine(data => data.newPassword === data.confirmNewPassword, {
		message: 'New password do not match',
		path: ['confirmNewPassword'],
	})

export default function Step2({
	email,
	onPrevStep,
}: {
	email: string
	onPrevStep: () => void
}) {
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			newPassword: '',
			otpCode: '',
			confirmNewPassword: '',
		},
	})

	const [count, { startCountdown, stopCountdown, resetCountdown }] =
		useCountdown({
			countStart: 60,
		})

	const router = useRouter()

	const { mutate, isPending } = useMutation({
		mutationFn: resetPassword,
		onError: error => handleResetError(error),
		onSuccess: () => {
			toast.success('Password reset successfully', {
				position: 'bottom-right',
			})
			router.push(routes.logIn)
		},
	})

	const { mutate: resendCode } = useMutation({
		mutationFn: (email: string) => requestForgotPasswordOtp(email),
		onSuccess: () => {
			toast.success('Please check your email to enter the OTP code.', {
				position: 'bottom-right',
			})
		},
		onError: error => handleResetError(error),
	})

	useEffect(() => {
		startCountdown()
		return () => {
			stopCountdown()
		}
	}, [startCountdown, stopCountdown])

	function resendOtpCode() {
		resendCode(email)
		resetCountdown()
		startCountdown()
	}

	function onSubmit(values: z.infer<typeof formSchema>) {
		const { newPassword, otpCode } = values
		mutate({
			otp: otpCode,
			email,
			password: newPassword,
			confirmPassword: newPassword,
		})
	}

	return (
		<Form {...form}>
			{isPending && <Loader />}
			<form onSubmit={form.handleSubmit(onSubmit)}>
				<div className='flex flex-col items-center justify-center text-center'>
					<h1 className='text-2xl font-bold mb-2'>Reset Password</h1>
					<h2 className='mb-6'>
						The verification code has been sent to your email{' '}
						<span className='text-sm font-medium'>{email}</span>
					</h2>
				</div>

				<div className='space-y-4'>
					<FormField
						control={form.control}
						name='newPassword'
						render={({ field }) => (
							<FormItem>
								<FormLabel>New password</FormLabel>
								<FormControl>
									<PasswordInput autoComplete='new-password' {...field} />
								</FormControl>

								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name='confirmNewPassword'
						render={({ field }) => (
							<FormItem>
								<FormLabel>Confirm password</FormLabel>
								<FormControl>
									<PasswordInput autoComplete='new-password' {...field} />
								</FormControl>

								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name='otpCode'
						render={({ field }) => (
							<FormItem>
								<FormLabel>OTP Code</FormLabel>
								<FormControl>
									<Input placeholder='XXXXXXXX' {...field} />
								</FormControl>

								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				<div className='relative flex flex-col items-end justify-end mt-3'>
					<button
						disabled={count > 0}
						onClick={resendOtpCode}
						className={`text-primary-500 font-medium text-sm 
                        disabled:opacity-80 flex items-center justify-center cursor-pointer 
                        ${count > 0 && 'pointer-events-none'} opacity-60 hover:opacity-100 ease-in-out transition-all`}
					>
						{count > 0 && (
							<span className='text-xs text-primary-400 font-normal mr-1'>
								({count})
							</span>
						)}
						Resend OTP
					</button>
				</div>

				<div className='flex flex-col items-center justify-center mt-2'>
					<Button
						type='submit'
					>
						Submit
					</Button>

					<Button
						className='mt-8 w-full rounded-full group cursor-pointer'
						size='lg'
						variant='outline'
						type='button'
						onClick={onPrevStep}
					>
						<ArrowLeft
							className='mr-2 h-5 transition-all ease-out ml-2 
                    group-hover:mr-4 group-hover:ml-0'
						/>
						Back
					</Button>
				</div>
			</form>
		</Form>
	)
}

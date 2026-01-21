'use client'
import Alignment from '@/components/ui/alignment'
import { Button } from '@/components/ui/button'
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormMessage,
} from '@/components/ui/form'
import {
	InputOTP,
	InputOTPGroup,
	InputOTPSlot,
} from '@/components/ui/input-otp'
import { LoadingButton } from '@/components/ui/loading-button'
import Loading from '@/components/ui/loading'
import ResendOtpButton from '@/components/ui/resend-otp-button'
import routes from '@/configs/routes'
import { useSendOtp, useVerifyOtp } from '@/hooks'
import { SendOtpResponse, VerifyOtpDto } from '@/lib/@types'
import { encryptPayload } from '@/lib/utils'
import { useAppStore } from '@/store'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import z from 'zod'
import VerifySessionExpired from './VerifySessionExpired'

const formSchema = z.object({
	otp: z.string().min(6, {
		message: 'Your otp vetification must be 6 characters.',
	}),
})

const VerifyOtpForm = () => {
	const router = useRouter()
	const { mutate: mutateSendOtp } = useSendOtp()
	const { emailOtpVerified, hasHydrated } = useAppStore()
	const { isPending, mutate } = useVerifyOtp()
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			otp: '',
		},
	})

	const handleSendOtp = () => {
		if (!emailOtpVerified) return
		mutateSendOtp(
			{ email: emailOtpVerified },
			{
				onSuccess: (data: SendOtpResponse) => {
					toast.success(data.message)
				},
			},
		)
	}

	function onSubmit(values: z.infer<typeof formSchema>) {
		if (!emailOtpVerified) return
		const verifyOtpDto: VerifyOtpDto = {
			email: emailOtpVerified,
			otp: values.otp,
		}
		mutate(verifyOtpDto, {
			onSuccess: (data, variables) => {
				const secretKey = encryptPayload({
					email: variables.email,
					is_verified: true,
				})
				router.push(
					`${routes.emailVerifiedSuccess}?token=${encodeURIComponent(secretKey)}`,
				)
			},
		})
	}

	/**
	 * Journey 3 Fix #H1: Auto-submit when 6 digits are entered.
	 * No need to click submit button — better UX.
	 */
	const handleOtpChange = (value: string) => {
		form.setValue('otp', value)
		if (value.length === 6) {
			form.handleSubmit(onSubmit)()
		}
	}

	/**
	 * Journey 3 Fix #H2: Handle "wrong email?" - clear session and go back.
	 */
	const handleWrongEmail = () => {
		localStorage.removeItem('resendOtpTime')
		localStorage.removeItem('app-storage') // Clear persisted OTP email
		router.push(routes.signUp)
	}
	/**
	 * Journey 3 Fix #1 (continued): Wait for store hydration before checking session.
	 * Before: Page showed "Session Expired" briefly before localStorage was read.
	 * After: Show loading while hydrating, then check session state.
	 */
	if (!hasHydrated) return <Loading />
	if (!emailOtpVerified) return <VerifySessionExpired />

	return (
		<>
			<div className='md:mb-4 mb-2 flex flex-col items-center just-center text-center'>
				<h1 className='text-2xl font-bold'>Email Verification</h1>
				<p className='md:text-sm text-xs text-walnut'>
					We&apos;ve sent a code to your email. Please enter it below.
				</p>
				<button
					type='button'
					onClick={handleWrongEmail}
					className='text-xs text-primary hover:underline mt-1'
				>
					Wrong email? Go back
				</button>
			</div>

			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className='flex flex-col items-center justify-center md:gap-4 gap-3 md:w-full'
				>
					<FormField
						control={form.control}
						name='otp'
						render={({ field }) => (
							<FormItem
								className='flex items-center justify-center flex-col text-center
								md:w-[80%] w-full flex-1'
							>
								<FormControl>
									<InputOTP
										maxLength={6}
										value={field.value}
										onChange={handleOtpChange}
									>
										<InputOTPGroup>
											<InputOTPSlot index={0} />
											<InputOTPSlot index={1} />
											<InputOTPSlot index={2} />
											<InputOTPSlot index={3} />
											<InputOTPSlot index={4} />
											<InputOTPSlot index={5} />
										</InputOTPGroup>
									</InputOTP>
								</FormControl>
								<FormMessage />
								<Alignment align='right' className='-mb-2'>
									<ResendOtpButton onResend={handleSendOtp} />
								</Alignment>
							</FormItem>
						)}
					/>

					{isPending ? (
						<LoadingButton
							text='Please wait...'
							className='md:w-[80%] w-full py-5'
						/>
					) : (
						<Button
							type='submit'
							className='md:w-[80%] w-full cursor-pointer 
                        bg-gold hover:bg-gold/90 text-charcoal'
							size='lg'
						>
							Submit
						</Button>
					)}
				</form>
			</Form>

			<div
				className='flex items-center md:gap-2 gap-1 md:mt-4 mt-3 text-sm
					text-center justify-center'
			>
				<p>Already have an account?</p>
				<Link
					href={routes.logIn}
					onClick={() => localStorage.removeItem('resendOtpTime')}
					className='hover:underline cursor-pointer text-copper'
				>
					Sign in
				</Link>
			</div>
		</>
	)
}

export default VerifyOtpForm

'use client'

import { Button } from '@/components/ui/button'
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import Loader from '@/components/ui/loader'
import routes from '@/configs/routes'
import { requestForgotPasswordOtp } from '@/services'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { z } from 'zod'

const formSchema = z.object({
	email: z.email('Invalid email.'),
})

export default function Step1({
	initialEmail = '',
	onNextStep,
}: {
	initialEmail?: string
	onNextStep: (email: string) => void
}) {
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: initialEmail,
		},
	})

	const { mutate, isPending } = useMutation({
		mutationFn: (email: string) => requestForgotPasswordOtp(email),
		onSuccess: () => {
			toast.success('Please check your email to enter the OTP code.', {
				position: 'bottom-right',
			})
			onNextStep(form.getValues('email'))
		},
		onError(error) {
			// CONTEXTUAL error handling - not generic handleAxiosError
			const axiosError = error as AxiosError<{ message?: string }>
			const status = axiosError.response?.status
			const backendMessage = axiosError.response?.data?.message
			
			if (status === 404 || backendMessage?.includes('not found')) {
				// User not found - contextual message for forgot password
				toast.error('No account found with this email. Please check and try again.', {
					position: 'bottom-right',
				})
			} else if (status === 429) {
				toast.error('Too many attempts. Please wait a moment and try again.', {
					position: 'bottom-right',
				})
			} else {
				toast.error('Something went wrong. Please try again.', {
					position: 'bottom-right',
				})
			}
		},
	})

	function onSubmit(values: z.infer<typeof formSchema>) {
		mutate(values.email)
	}

	return (
		<Form {...form}>
			{isPending && <Loader />}
			<form onSubmit={form.handleSubmit(onSubmit)}>
				<div className='flex flex-col items-center justify-center text-center'>
					<h1 className='text-2xl font-bold'>Reset Password</h1>
					<h2 className='mb-7'>
						Enter the email you used to register to recover your password.
					</h2>
				</div>

				<FormField
					control={form.control}
					name='email'
					render={({ field }) => (
						<FormItem>
							<FormControl>
								<Input
									type='email'
									placeholder='example@gmail.com'
									autoFocus
									{...field}
								/>
							</FormControl>

							<FormMessage />
						</FormItem>
					)}
				/>
				<div className='mt-4 w-full flex flex-col items-center justify-center'>
					<Button						type='submit'						className='bg-gold hover:bg-gold/90 text-charcoal cursor-pointer
                w-fit mx-auto'
					>
						Continue
						<ArrowRight className='ml-2 h-5' />
					</Button>
					<Button
						className='mt-8 w-full rounded-full group'
						size='lg'
						variant='outline'
						asChild
					>
						<Link href={routes.logIn}>
							<ArrowLeft
								className='mr-2 h-5 transition-all ease-out ml-2 
                        group-hover:mr-4 group-hover:ml-0'
							/>
							Back to Sign In
						</Link>
					</Button>
				</div>
			</form>
		</Form>
	)
}

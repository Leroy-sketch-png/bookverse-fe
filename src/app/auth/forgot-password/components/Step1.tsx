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
import { SendOtpResponse } from '@/lib/types'
import { handleAxiosError } from '@/lib/utils'
import { sendOtp } from '@/services'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { z } from 'zod'

const formSchema = z.object({
	email: z.email('Invalid email.'),
})

export default function Step1({
	onNextStep,
}: {
	onNextStep: (email: string) => void
}) {
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: '',
		},
	})

	const { mutate, isPending } = useMutation({
		mutationFn: sendOtp,
		onSuccess: (data: SendOtpResponse) => {
			if (!data.code) {
				toast.success('Please check your email to enter the OTP code.', {
					position: 'bottom-right',
				})
				onNextStep(form.getValues('email'))
			}
		},
		onError(error) {
			handleAxiosError(error)
		},
	})

	function onSubmit(values: z.infer<typeof formSchema>) {
		mutate({ email: values.email })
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
					<Button
						className='bg-[#11DCE8] hover:bg-[#1ac0c9] cursor-pointer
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

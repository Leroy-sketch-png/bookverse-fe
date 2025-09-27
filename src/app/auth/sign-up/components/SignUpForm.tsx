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
import { encryptPayload } from '@/lib/utils'
import { useAppStore } from '@/store'
import { zodResolver } from '@hookform/resolvers/zod'
import { omit } from 'lodash'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import z from 'zod'

const formSchema = z
	.object({
		email: z.email('Invalid email.'),
		password: z
			.string()
			.min(1, "Password can't be empty.")
			.min(6, 'Password must be at least 6 characters.'),
		confirmPassword: z.string().min(1, "Confirm password can't be empty."),
		username: z
			.string()
			.min(1, "Username can't be empty.")
			.min(6, 'Username must be at least 6 characters.'),
	})
	.refine(data => data.password === data.confirmPassword, {
		message: 'Password do not match',
		path: ['confirmPassword'],
	})

const SignUpForm = () => {
	const router = useRouter()
	const { setEmailOtpVerified } = useAppStore()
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
		setEmailOtpVerified(values.email)
		const token = encryptPayload({
			email: '',
			username: '',
		})
		router.push(`${routes.verifyOtp}?token=${encodeURIComponent(token)}`)
		mutate(omit(values, ['confirmPassword']), {
			onSuccess: (data, variables) => {
				if (!data.code) {
					const token = encryptPayload({
						email: variables.email,
						username: variables.username,
					})
					router.push(`${routes.verifyOtp}?token=${encodeURIComponent(token)}`)
				}
			},
		})
	}

	return (
		<>
			<div className='md:mb-8 mb-6 flex flex-col items-center just-center text-center'>
				<h1 className='text-2xl font-bold'>Get Started</h1>
				<p className='md:text-sm text-xs text-gray-500'>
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
										<Input placeholder='ngocanh?' autoFocus {...field} />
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
										<PasswordInput {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='confirmPassword'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Confirm Password</FormLabel>
									<FormControl>
										<PasswordInput {...field} />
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
						bg-[#11DCE8] hover:bg-[#1ac0c9]'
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

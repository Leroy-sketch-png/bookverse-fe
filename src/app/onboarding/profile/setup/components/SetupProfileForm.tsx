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
import MultiSelect from '@/components/ui/multi-select'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import patterns from '@/configs/patterns'
import routes from '@/configs/routes'
import { useSetupProfile } from '@/hooks'
import { AccountTypeEnum } from '@/lib/enums'
import { zodResolver } from '@hookform/resolvers/zod'
import { omit } from 'lodash'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import z from 'zod'

const formSchema = z.object({
	fullName: z.string().min(1, `Fullname can't be empty.`),
	location: z.string().min(1, `Address can't be empty.`),
	accountType: z.enum(
		AccountTypeEnum,
		'Please select your account type (Buyer or Seller).',
	),
	phoneNumber: z.string().regex(patterns.phoneNumber, 'Invalid phone number.'),
	bio: z.string().optional(),
})

const SetupProfileForm = () => {
	const [selectedBookGenres, setSelectedBookGenres] = useState<string[]>([])
	const router = useRouter()
	const [isClickedSubmitButton, setIsClickedSubmitButton] =
		useState<boolean>(false)
	const { mutate, isPending } = useSetupProfile()
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			fullName: '',
			location: '',
			accountType: AccountTypeEnum.BUYER,
			phoneNumber: '',
			bio: '',
		},
	})
	const [errorMessage, setErrorMessage] = useState<string | null>(null)

	useEffect(() => {
		if (!selectedBookGenres?.length && isClickedSubmitButton)
			setErrorMessage('Please select the book genres you are interested in.')
		else setErrorMessage(null)
	}, [selectedBookGenres, isClickedSubmitButton])

	function onSubmit(values: z.infer<typeof formSchema>) {
		setIsClickedSubmitButton(true)
		if (!selectedBookGenres.length) {
			setErrorMessage('Please select the book genres you are interested in.')
			return
		}
		setErrorMessage(null)
		mutate(
			{
				...omit(values, ['bio']),
				displayName: values.fullName, // Backend expects displayName for public-facing name
				preferences: selectedBookGenres.join(','),
				...(values?.bio?.trim() ? { bio: values.bio.trim() } : {}),
			},
			{
				onSuccess: () => {
					toast.success('Profile setup successful!', {
						position: 'bottom-right',
					})
					setIsClickedSubmitButton(false)

					// Redirect based on account type
					if (values.accountType === AccountTypeEnum.CASUAL_SELLER) {
						router.push(routes.seller.onboarding)
					} else {
						router.push(routes.dashboard)
					}
				},
			},
		)
	}

	return (
		<>
			<div className='md:mb-4 mb-2 flex flex-col items-center justify-center text-center'>
				<h1 className='text-2xl font-bold'>Profile Setup</h1>
				<p className='md:text-sm text-xs text-gray-500'>
					Since this is your first time logging in, we&apos;d like to know a bit
					more about you to complete your profile.
				</p>
			</div>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<div className='space-y-4'>
						<FormField
							control={form.control}
							name='fullName'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='text-black'>Fullname</FormLabel>
									<FormControl>
										<Input placeholder='John Doe' autoFocus {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='phoneNumber'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='text-black'>Phone number</FormLabel>
									<FormControl>
										<Input placeholder='+1 (555) 123-4567' {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='location'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='text-black'>Address</FormLabel>
									<FormControl>
										<Input
											placeholder='123 Main Street, New York, NY 10001'
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='bio'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='text-black'>Bio (Optional)</FormLabel>
									<FormControl>
										<Textarea
											placeholder='Tell us a bit about yourself...'
											className='resize-none min-h-[80px]'
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='accountType'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='text-black'>Choose your role</FormLabel>
									<FormControl>
										<Select
											onValueChange={field.onChange}
											defaultValue={field.value}
										>
											<FormControl>
												<SelectTrigger className='w-full'>
													<SelectValue />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												<SelectItem
													value={AccountTypeEnum.BUYER}
													className='cursor-pointer'
												>
													BUYER
												</SelectItem>
												<SelectItem
													value={AccountTypeEnum.CASUAL_SELLER}
													className='cursor-pointer'
												>
													CASUAL SELLER
												</SelectItem>
											</SelectContent>
										</Select>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<MultiSelect
							label='Select your favorite book genres'
							options={[
								{ label: 'Literature', value: 'literature' },
								{ label: 'Science & Tech', value: 'science' },
								{ label: 'Business', value: 'business' },
								{ label: 'Psychology', value: 'psychology' },
								{ label: 'Children', value: 'children' },
							]}
							value={selectedBookGenres}
							onChange={setSelectedBookGenres}
							error={errorMessage ? errorMessage : undefined}
						/>
					</div>
					{isPending ? (
						<LoadingButton text='Please wait...' className='w-full mt-8' />
					) : (
						<Button
							className='w-full mt-8 cursor-pointer 
							bg-cyan-400 hover:bg-cyan-500'
							size='lg'
						>
							Submit
						</Button>
					)}
				</form>
			</Form>
		</>
	)
}

export default SetupProfileForm

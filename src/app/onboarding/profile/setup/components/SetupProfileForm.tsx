'use client'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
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
import { useFormShortcut } from '@/hooks/use-form-shortcut'
import { useUpdateAvatar } from '@/hooks/use-setup-profile'
import { AccountTypeEnum } from '@/lib/enums'
import { zodResolver } from '@hookform/resolvers/zod'
import { Camera, Loader2 } from 'lucide-react'
import { omit } from 'lodash'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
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
	const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
	const fileInputRef = useRef<HTMLInputElement>(null)
	const router = useRouter()
	const [isClickedSubmitButton, setIsClickedSubmitButton] =
		useState<boolean>(false)
	const { mutate, isPending } = useSetupProfile()
	const { mutate: uploadAvatar, isPending: isUploadingAvatar } = useUpdateAvatar()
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
	const [hasInteractedWithGenres, setHasInteractedWithGenres] = useState(false)

	// Handle genre changes with immediate validation
	const handleGenreChange = (genres: string[]) => {
		setSelectedBookGenres(genres)
		setHasInteractedWithGenres(true)
		
		// Clear error immediately when user selects genres
		if (genres.length > 0) {
			setErrorMessage(null)
		} else if (hasInteractedWithGenres || isClickedSubmitButton) {
			// Show error if user cleared selection after interacting
			setErrorMessage('Please select at least one book genre.')
		}
	}

	useEffect(() => {
		if (!selectedBookGenres?.length && isClickedSubmitButton)
			setErrorMessage('Please select at least one book genre.')
		else if (selectedBookGenres?.length > 0)
			setErrorMessage(null)
	}, [selectedBookGenres, isClickedSubmitButton])

	function onSubmit(values: z.infer<typeof formSchema>) {
		setIsClickedSubmitButton(true)
		if (!selectedBookGenres.length) {
			setErrorMessage('Please select at least one book genre.')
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
						// Buyers get a welcome celebration page!
						router.push(routes.welcome)
					}
				},
			},
		)
	}

	const handleAvatarClick = () => {
		fileInputRef.current?.click()
	}

	const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (!file) return

		// Validate file type
		if (!file.type.startsWith('image/')) {
			toast.error('Please select an image file')
			return
		}

		// Validate file size (max 5MB)
		if (file.size > 5 * 1024 * 1024) {
			toast.error('Image must be less than 5MB')
			return
		}

		// Create preview
		const reader = new FileReader()
		reader.onloadend = () => {
			setAvatarPreview(reader.result as string)
		}
		reader.readAsDataURL(file)

		// Upload immediately
		uploadAvatar(file, {
			onSuccess: () => {
				toast.success('Avatar uploaded!', { position: 'bottom-right' })
			},
			onSettled: () => {
				if (fileInputRef.current) {
					fileInputRef.current.value = ''
				}
			},
		})
	}

	const getInitials = () => {
		const name = form.watch('fullName')
		if (!name) return '?'
		return name
			.split(' ')
			.map(n => n[0])
			.join('')
			.toUpperCase()
			.slice(0, 2)
	}

	// Keyboard shortcut: Ctrl+Enter to submit
	const { handleKeyDown } = useFormShortcut(() => form.handleSubmit(onSubmit)())

	return (
		<>
			<div className='md:mb-4 mb-2 flex flex-col items-center justify-center text-center'>
				<h1 className='text-2xl font-bold'>Profile Setup</h1>
				<p className='md:text-sm text-xs text-walnut'>
					Since this is your first time logging in, we&apos;d like to know a bit
					more about you to complete your profile.
				</p>
			</div>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} onKeyDown={handleKeyDown}>
					<div className='space-y-4'>
						{/* Avatar Upload Section */}
						<div className='flex flex-col items-center mb-6'>
							<div className='relative'>
								<Avatar 
									className='w-24 h-24 cursor-pointer border-2 border-dashed border-muted-foreground/30 hover:border-primary transition-colors'
									onClick={handleAvatarClick}
								>
									{avatarPreview ? (
										<AvatarImage src={avatarPreview} alt='Profile' />
									) : (
										<AvatarFallback className='text-2xl bg-primary/10'>
											{getInitials()}
										</AvatarFallback>
									)}
								</Avatar>
								<button
									type='button'
									onClick={handleAvatarClick}
									disabled={isUploadingAvatar}
									className='absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors disabled:opacity-50'
								>
									{isUploadingAvatar ? (
										<Loader2 className='w-4 h-4 animate-spin' />
									) : (
										<Camera className='w-4 h-4' />
									)}
								</button>
							</div>
							<input
								ref={fileInputRef}
								type='file'
								accept='image/*'
								onChange={handleAvatarChange}
								className='hidden'
							/>
							<p className='text-xs text-muted-foreground mt-2'>
								Click to upload profile photo (optional)
							</p>
						</div>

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
							label='Select your favorite book genres *'
							options={[
								{ label: 'Literature', value: 'literature' },
								{ label: 'Science & Tech', value: 'science' },
								{ label: 'Business', value: 'business' },
								{ label: 'Psychology', value: 'psychology' },
								{ label: 'Children', value: 'children' },
							]}
							value={selectedBookGenres}
							onChange={handleGenreChange}
							error={errorMessage ? errorMessage : undefined}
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
							Submit
						</Button>
					)}
				</form>
			</Form>
		</>
	)
}

export default SetupProfileForm

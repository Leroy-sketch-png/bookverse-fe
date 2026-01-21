'use client'

import { Button } from '@/components/ui/button'
import { ConditionSelector } from '@/components/ui/condition-selector'
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { LoadingButton } from '@/components/ui/loading-button'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import Image from 'next/image'
import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, Percent, Upload, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { z } from 'zod'
import { useGetBookListing, useUpdateBookListing } from '@/hooks/use-seller'
import routes from '@/configs/routes'

const bookCategories = [
	{ value: 'fiction', label: 'Fiction' },
	{ value: 'non_fiction', label: 'Non-Fiction' },
	{ value: 'science', label: 'Science' },
	{ value: 'history', label: 'History' },
	{ value: 'biography', label: 'Biography' },
	{ value: 'self_help', label: 'Self-Help' },
	{ value: 'technology', label: 'Technology' },
	{ value: 'art', label: 'Art' },
	{ value: 'children', label: 'Children' },
	{ value: 'comics', label: 'Comics & Graphic Novels' },
] as const

const editBookListingSchema = z.object({
	title: z
		.string()
		.min(3, 'Title must be at least 3 characters')
		.max(200, 'Title must be less than 200 characters'),
	author: z
		.string()
		.min(2, 'Author name must be at least 2 characters')
		.max(100, 'Author name must be less than 100 characters'),
	isbn: z
		.string()
		.regex(
			/^(?:\d{10}|\d{13})$/,
			'ISBN must be either 10 or 13 digits (no hyphens)',
		)
		.optional()
		.or(z.literal('')),
	condition: z.enum(['new', 'like_new', 'very_good', 'good', 'acceptable'], {
		message: 'Please select the book condition',
	}),
	conditionNotes: z
		.string()
		.max(500, 'Condition notes must be less than 500 characters')
		.optional(),
	category: z.enum(
		[
			'fiction',
			'non_fiction',
			'science',
			'history',
			'biography',
			'self_help',
			'technology',
			'art',
			'children',
			'comics',
		],
		{
			message: 'Please select a category',
		},
	),
	price: z
		.number()
		.min(1000, 'Price must be at least ₫1,000')
		.max(50000000, 'Price must be less than ₫50,000,000'),
	originalPrice: z
		.number()
		.min(0, 'Original price cannot be negative')
		.max(50000000, 'Original price must be less than ₫50,000,000')
		.optional(),
	stock: z
		.number()
		.int('Stock must be a whole number')
		.min(0, 'Stock cannot be negative')
		.max(1000, 'Stock must be less than 1,000'),
	description: z
		.string()
		.min(50, 'Description must be at least 50 characters')
		.max(2000, 'Description must be less than 2000 characters'),
	publishYear: z
		.number()
		.int('Publish year must be a valid year')
		.min(1000, 'Year must be 1000 or later')
		.max(new Date().getFullYear() + 1, 'Year cannot be in the future'),
	publisher: z
		.string()
		.min(2, 'Publisher name must be at least 2 characters')
		.max(100, 'Publisher name must be less than 100 characters'),
	status: z.enum(['ACTIVE', 'DRAFT', 'PAUSED'], {
		message: 'Please select a status',
	}),
})

type EditBookListingFormData = z.infer<typeof editBookListingSchema>

type ImageFile = {
	id: string
	url: string
	file?: File
	isExisting: boolean
}

export default function EditBookListingForm({
	listingId,
}: {
	listingId: string
}) {
	const router = useRouter()
	const numericId = parseInt(listingId, 10)
	const { data: listingData, isLoading, isError } = useGetBookListing(numericId)
	const { mutate: updateListing, isPending } = useUpdateBookListing()
	const [images, setImages] = useState<ImageFile[]>([])

	const form = useForm<EditBookListingFormData, any, EditBookListingFormData>({
		resolver: zodResolver(editBookListingSchema),
		defaultValues: {
			title: '',
			author: '',
			isbn: '',
			condition: 'good',
			conditionNotes: '',
			category: 'fiction',
			price: 0,
			originalPrice: undefined,
			stock: 0,
			description: '',
			publishYear: new Date().getFullYear(),
			publisher: '',
			status: 'ACTIVE',
		},
	})

	// Calculate discount percentage
	const watchedPrice = form.watch('price')
	const watchedOriginalPrice = form.watch('originalPrice')
	const discountPercent = useMemo(() => {
		if (watchedOriginalPrice && watchedOriginalPrice > watchedPrice) {
			return Math.round(
				((watchedOriginalPrice - watchedPrice) / watchedOriginalPrice) * 100,
			)
		}
		return 0
	}, [watchedPrice, watchedOriginalPrice])

	// Load listing data from API
	useEffect(() => {
		if (listingData?.result) {
			const listing = listingData.result

			// Set form values
			// Backend returns UPPERCASE condition (e.g., LIKE_NEW), but form uses lowercase
			form.reset({
				title: listing.title,
				author: listing.author,
				isbn: listing.isbn,
				condition: listing.condition.toLowerCase() as EditBookListingFormData['condition'],
				conditionNotes: listing.conditionNotes || '',
				category: listing.category as EditBookListingFormData['category'],
				price: listing.price,
				originalPrice: listing.originalPrice || undefined,
				stock: listing.stock,
				description: listing.description,
				publishYear: listing.publishYear,
				publisher: listing.publisher,
				status:
					(listing.status as EditBookListingFormData['status']) || 'DRAFT',
			})

			// Set existing images
			if (listing.images?.length > 0) {
				setImages(
					listing.images.map((url, index) => ({
						id: `existing-${index}`,
						url,
						isExisting: true,
					})),
				)
			}
		}
	}, [listingData, form])

	const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(e.target.files || [])

		if (images.length + files.length > 5) {
			toast.error('You can only upload up to 5 images')
			return
		}

		files.forEach(file => {
			if (file.size > 5 * 1024 * 1024) {
				toast.error(`${file.name} is too large. Maximum size is 5MB`)
				return
			}

			if (!file.type.startsWith('image/')) {
				toast.error(`${file.name} is not an image file`)
				return
			}

			const reader = new FileReader()
			reader.onload = e => {
				const newImage: ImageFile = {
					id: `new-${Date.now()}-${Math.random()}`,
					url: e.target?.result as string,
					file,
					isExisting: false,
				}
				setImages(prev => [...prev, newImage])
			}
			reader.readAsDataURL(file)
		})

		e.target.value = ''
	}

	const removeImage = (id: string) => {
		setImages(prev => prev.filter(img => img.id !== id))
	}

	const onSubmit = (data: EditBookListingFormData) => {
		if (images.length === 0) {
			toast.error('Please upload at least one image')
			return
		}

		// Prepare image files for upload
		const imageFiles = images
			.filter(img => !img.isExisting && img.file)
			.map(img => img.file!)

		updateListing({
			id: numericId,
			data: {
				...data,
				images: imageFiles,
			},
		})
	}

	if (isLoading) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<LoadingButton text='Loading listing...' />
			</div>
		)
	}

	// Handle error state (404 or other errors)
	if (isError || (!isLoading && !listingData?.result)) {
		return (
			<div className='flex flex-col items-center justify-center min-h-[400px] text-center'>
				<AlertCircle className='w-16 h-16 text-red-500 mb-4' />
				<h2 className='text-xl font-bold mb-2'>Listing Not Found</h2>
				<p className='text-muted-foreground mb-6'>
					This listing doesn&apos;t exist or you don&apos;t have permission to edit it.
				</p>
				<Link href={routes.seller.listings}>
					<Button>Back to Products</Button>
				</Link>
			</div>
		)
	}

	const description = form.watch('description')
	const conditionNotes = form.watch('conditionNotes')

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				className='bg-card border border-border rounded-lg p-6 space-y-8'
			>
				{/* Images Section */}
				<div className='space-y-4'>
					<div>
						<h3 className='text-lg font-semibold'>Book Images</h3>
						<p className='text-sm text-muted-foreground'>
							Upload up to 5 images. First image will be the cover.
						</p>
					</div>

					{/* Image Upload Area */}
					<div className='border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors'>
						<input
							type='file'
							id='image-upload'
							accept='image/*'
							multiple
							onChange={handleImageUpload}
							className='hidden'
							disabled={images.length >= 5}
						/>
						<label
							htmlFor='image-upload'
							className={`cursor-pointer ${images.length >= 5 ? 'opacity-50 cursor-not-allowed' : ''}`}
						>
							<Upload className='h-12 w-12 mx-auto mb-4 text-muted-foreground' />
							<p className='text-sm font-medium mb-1'>Click to upload images</p>
							<p className='text-xs text-muted-foreground'>
								PNG, JPG up to 5MB (max 5 images)
							</p>
						</label>
					</div>

					{/* Image Preview Grid */}
					{images.length > 0 && (
						<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4'>
							{images.map((image, index) => (
								<div key={image.id} className='relative group'>
									<div className='aspect-[3/4] bg-muted rounded-lg overflow-hidden border border-border relative'>
										<Image
											src={image.url}
											alt={`Upload ${index + 1}`}
											fill
											className='object-cover'
											sizes='(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw'
										/>
									</div>
									<button
										type='button'
										onClick={() => removeImage(image.id)}
										className='absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity'
										aria-label='Remove image'
									>
										<X className='h-4 w-4' />
									</button>
									{index === 0 && (
										<span className='absolute bottom-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded'>
											Cover
										</span>
									)}
									{image.isExisting && (
										<span className='absolute top-2 left-2 bg-muted text-muted-foreground text-xs px-2 py-1 rounded'>
											Existing
										</span>
									)}
								</div>
							))}
						</div>
					)}
				</div>

				{/* Basic Information */}
				<div className='space-y-4'>
					<h3 className='text-lg font-semibold'>Basic Information</h3>

					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<FormField
							control={form.control}
							name='title'
							render={({ field }) => (
								<FormItem className='md:col-span-2'>
									<FormLabel className='required'>Book Title</FormLabel>
									<FormControl>
										<Input placeholder='Enter book title' {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='author'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='required'>Author</FormLabel>
									<FormControl>
										<Input placeholder='Enter author name' {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='isbn'
							render={({ field }) => (
								<FormItem>
									<FormLabel>ISBN</FormLabel>
									<FormControl>
										<Input placeholder='Enter ISBN (optional)' {...field} />
									</FormControl>
									<FormDescription>10 or 13 digits, no hyphens</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='publisher'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='required'>Publisher</FormLabel>
									<FormControl>
										<Input placeholder='Enter publisher name' {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='publishYear'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='required'>Publish Year</FormLabel>
									<FormControl>
										<Input
											type='number'
											min={1000}
											max={new Date().getFullYear() + 1}
											placeholder='Enter year'
											{...field}
											onChange={e =>
												field.onChange(parseInt(e.target.value) || 0)
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
				</div>

				{/* Classification */}
				<div className='space-y-4'>
					<h3 className='text-lg font-semibold'>Classification</h3>

					<FormField
						control={form.control}
						name='category'
						render={({ field }) => (
							<FormItem>
								<FormLabel className='required'>Category</FormLabel>
								<FormControl>
									<select
										{...field}
										className='w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring'
									>
										{bookCategories.map(cat => (
											<option key={cat.value} value={cat.value}>
												{cat.label}
											</option>
										))}
									</select>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name='condition'
						render={({ field }) => (
							<FormItem>
								<FormLabel className='required'>Book Condition</FormLabel>
								<FormControl>
									<ConditionSelector
										value={field.value}
										onChange={field.onChange}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name='conditionNotes'
						render={({ field }) => (
							<FormItem>
								<FormLabel>Condition Notes (Optional)</FormLabel>
								<FormControl>
									<Textarea
										placeholder='Describe any wear, markings, or defects...'
										className='min-h-[80px] resize-none'
										{...field}
									/>
								</FormControl>
								<FormDescription>
									{(conditionNotes || '').length}/500 characters
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				{/* Pricing & Stock */}
				<div className='space-y-4'>
					<h3 className='text-lg font-semibold'>Pricing & Inventory</h3>

					<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
						<FormField
							control={form.control}
							name='price'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='required'>
										Selling Price (₫)
									</FormLabel>
									<FormControl>
										<div className='relative'>
											<span className='absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground'>
												₫
											</span>
											<Input
												type='number'
												min={1000}
												max={50000000}
												step='1000'
												placeholder='150000'
												className='pl-7'
												{...field}
												onChange={e =>
													field.onChange(parseFloat(e.target.value) || 0)
												}
											/>
										</div>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='originalPrice'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Original Price (Optional)</FormLabel>
									<FormControl>
										<div className='relative'>
											<span className='absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground'>
												₫
											</span>
											<Input
												type='number'
												min={0}
												max={50000000}
												step='1000'
												placeholder='200000'
												className='pl-7'
												{...field}
												value={field.value || ''}
												onChange={e =>
													field.onChange(
														e.target.value
															? parseFloat(e.target.value)
															: undefined,
													)
												}
											/>
										</div>
									</FormControl>
									<FormDescription>
										{discountPercent > 0 && (
											<span className='flex items-center gap-1 text-green-600 font-medium'>
												<Percent className='h-3 w-3' />
												{discountPercent}% off
											</span>
										)}
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='stock'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='required'>Stock Quantity</FormLabel>
									<FormControl>
										<Input
											type='number'
											min={0}
											max={1000}
											placeholder='Enter quantity'
											{...field}
											onChange={e =>
												field.onChange(parseInt(e.target.value) || 0)
											}
										/>
									</FormControl>
									<FormDescription>Available copies for sale</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Status Toggle */}
					<FormField
						control={form.control}
						name='status'
						render={({ field }) => (
							<FormItem>
								<div className='flex items-center justify-between rounded-lg border border-border p-4'>
									<div className='space-y-0.5'>
										<Label className='text-base font-medium'>
											Listing Status
										</Label>
										<p className='text-sm text-muted-foreground'>
											{field.value === 'ACTIVE'
												? 'This listing is visible to buyers'
												: 'This listing is hidden from buyers'}
										</p>
									</div>
									<Switch
										checked={field.value === 'ACTIVE'}
										onCheckedChange={(checked: boolean) =>
											field.onChange(checked ? 'ACTIVE' : 'DRAFT')
										}
									/>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				{/* Description */}
				<div className='space-y-4'>
					<h3 className='text-lg font-semibold'>Description</h3>

					<FormField
						control={form.control}
						name='description'
						render={({ field }) => (
							<FormItem>
								<FormLabel className='required'>Book Description</FormLabel>
								<FormControl>
									<Textarea
										placeholder='Provide a detailed description of the book, its condition, and any notable features...'
										className='min-h-[150px] resize-none'
										{...field}
									/>
								</FormControl>
								<FormDescription>
									{description.length}/2000 characters (min 50)
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				{/* Action Buttons */}
				<div className='flex gap-3 pt-4'>
					<Button
						type='button'
						variant='outline'
						onClick={() => router.back()}
						disabled={isPending}
						className='flex-1 md:flex-initial md:min-w-[120px]'
					>
						Cancel
					</Button>
					{isPending ? (
						<LoadingButton
							text='Updating...'
							className='flex-1 md:flex-initial md:min-w-[200px]'
						/>
					) : (
						<Button
							type='submit'
							className='flex-1 md:flex-initial md:min-w-[200px]'
						>
							Update Listing
						</Button>
					)}
				</div>
			</form>
		</Form>
	)
}

'use client'

import { Button } from '@/components/ui/button'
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
import { LoadingButton } from '@/components/ui/loading-button'
import { Textarea } from '@/components/ui/textarea'
import { ConditionSelector } from '@/components/ui/condition-selector'
import { BookPreviewCard } from '@/components/ui/book-preview-card'
import Image from 'next/image'
import { zodResolver } from '@hookform/resolvers/zod'
import { Upload, X, Save, Percent, Search, Loader2, TrendingUp } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState, useRef, useMemo, useEffect, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { z } from 'zod'
import { useCreateBookListing } from '@/hooks/use-seller'
import { useBookLookup, useBookPriceStats } from '@/hooks/use-book-lookup'
import { useCategories } from '@/hooks/use-get-categories'
import { ListingStatus } from '@/lib/enums'
import { useDebounce } from '@/hooks/use-debounce'
import { formatCurrency } from '@/lib/utils'

const addBookListingSchema = z.object({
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
	category: z
		.string()
		.min(1, 'Please select a category'),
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
		.min(1, 'Stock must be at least 1')
		.max(1000, 'Stock must be less than 1,000'),
	description: z
		.string()
		.min(50, 'Description must be at least 50 characters')
		.max(2000, 'Description must be less than 2000 characters'),
	conditionNotes: z
		.string()
		.max(500, 'Condition notes must be less than 500 characters')
		.optional()
		.or(z.literal('')),
	publishYear: z
		.number()
		.int('Year must be a whole number')
		.min(1800, 'Year must be 1800 or later')
		.max(new Date().getFullYear(), `Year cannot be in the future`)
		.optional(),
	publisher: z
		.string()
		.max(100, 'Publisher name must be less than 100 characters')
		.optional()
		.or(z.literal('')),
})

type AddBookListingFormData = z.infer<typeof addBookListingSchema>

export default function AddBookListingForm() {
	const router = useRouter()
	const { mutate: createListing, isPending } = useCreateBookListing()
	const { data: categories = [], isLoading: categoriesLoading } = useCategories()
	const [imageFiles, setImageFiles] = useState<File[]>([])
	const [imagePreviews, setImagePreviews] = useState<string[]>([])
	const [isSavingDraft, setIsSavingDraft] = useState(false)
	const pendingStatusRef = useRef<ListingStatus>('ACTIVE')

	const form = useForm<AddBookListingFormData>({
		resolver: zodResolver(addBookListingSchema),
		defaultValues: {
			title: '',
			author: '',
			isbn: '',
			condition: 'good',
			category: '',
			price: 0,
			originalPrice: undefined,
			stock: 1,
			description: '',
			conditionNotes: '',
			publishYear: undefined,
			publisher: '',
		},
	})

	// ─────────────────────────────────────────────────────────────────────────
	// ISBN Auto-Fill Feature
	// ─────────────────────────────────────────────────────────────────────────
	const watchedIsbn = form.watch('isbn')
	const debouncedIsbn = useDebounce(watchedIsbn || '', 500)
	const [hasAppliedLookup, setHasAppliedLookup] = useState(false)
	// Track whether category was set from lookup (locked from seller override)
	const [categoryFromLookup, setCategoryFromLookup] = useState(false)
	
	const { data: lookupResult, isLoading: isLookingUp, isFetching } = useBookLookup(
		debouncedIsbn,
		{ enabled: !hasAppliedLookup } // Don't re-lookup after applying
	)
	
	// Fetch market price stats for the ISBN (for price suggestions)
	const { data: priceStats } = useBookPriceStats(debouncedIsbn)

	// Reset applied state when ISBN changes
	useEffect(() => {
		if (watchedIsbn !== debouncedIsbn) {
			setHasAppliedLookup(false)
			setCategoryFromLookup(false)
		}
	}, [watchedIsbn, debouncedIsbn])

	// Apply looked up data to form
	const applyLookupData = useCallback(() => {
		if (!lookupResult?.found || !lookupResult.data) return
		
		const data = lookupResult.data
		
		// Apply all available fields
		if (data.title) form.setValue('title', data.title)
		if (data.authors.length > 0) form.setValue('author', data.authors.join(', '))
		if (data.publisher) form.setValue('publisher', data.publisher)
		if (data.publishedDate) {
			const year = parseInt(data.publishedDate.substring(0, 4), 10)
			if (!isNaN(year) && year >= 1800 && year <= new Date().getFullYear()) {
				form.setValue('publishYear', year)
			}
		}
		if (data.description && data.description.length >= 50) {
			form.setValue('description', data.description.substring(0, 2000))
		}
		
		// Map category if we have one — match against fetched categories
		if (data.categories.length > 0 && categories.length > 0) {
			const categorySlugs = categories.map(c => c.slug)
			const matchedCategory = data.categories.find(cat => 
				categorySlugs.includes(cat)
			)
			if (matchedCategory) {
				form.setValue('category', matchedCategory)
				// PRODUCT RULE: Category belongs to THE BOOK, not the seller
				// Lock category when derived from authoritative source
				setCategoryFromLookup(true)
			}
		}
		
		setHasAppliedLookup(true)
		toast.success('Book data applied! Review and complete the remaining fields.')
	}, [lookupResult, form, categories])

	// Calculate discount percentage
	const watchedPrice = form.watch('price')
	const watchedOriginalPrice = form.watch('originalPrice')
	const discountPercent = useMemo(() => {
		if (
			watchedOriginalPrice &&
			watchedOriginalPrice > 0 &&
			watchedPrice > 0 &&
			watchedOriginalPrice > watchedPrice
		) {
			return Math.round(
				((watchedOriginalPrice - watchedPrice) / watchedOriginalPrice) * 100,
			)
		}
		return 0
	}, [watchedPrice, watchedOriginalPrice])

	const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(e.target.files || [])
		if (imageFiles.length + files.length > 5) {
			toast.error('Maximum 5 images allowed')
			return
		}

		// Validate file sizes (max 5MB each)
		const oversizedFiles = files.filter(file => file.size > 5 * 1024 * 1024)
		if (oversizedFiles.length > 0) {
			toast.error('Each image must be less than 5MB')
			return
		}

		setImageFiles(prev => [...prev, ...files])

		// Create previews
		files.forEach(file => {
			const reader = new FileReader()
			reader.onloadend = () => {
				setImagePreviews(prev => [...prev, reader.result as string])
			}
			reader.readAsDataURL(file)
		})
	}

	const removeImage = (index: number) => {
		setImageFiles(prev => prev.filter((_, i) => i !== index))
		setImagePreviews(prev => prev.filter((_, i) => i !== index))
	}

	const onSubmit = (data: AddBookListingFormData) => {
		if (imageFiles.length === 0) {
			toast.error('Please upload at least one book image')
			return
		}

		const status = pendingStatusRef.current
		setIsSavingDraft(status === 'DRAFT')

		createListing({
			...data,
			publisher: data.publisher || '',
			publishYear: data.publishYear || new Date().getFullYear(),
			images: imageFiles,
			status,
		})
	}

	const handlePublish = () => {
		pendingStatusRef.current = 'ACTIVE'
		form.handleSubmit(onSubmit)()
	}

	const handleSaveAsDraft = () => {
		pendingStatusRef.current = 'DRAFT'
		form.handleSubmit(onSubmit)()
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
				{/* Book Images */}
				<div className='bg-card rounded-lg shadow-sm border border-border p-6'>
					<h2 className='text-xl font-semibold mb-4'>Book Images</h2>

					<div className='space-y-4'>
						{/* Image Upload Area */}
						<div className='border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors'>
							<input
								type='file'
								accept='image/*'
								multiple
								onChange={handleImageUpload}
								className='hidden'
								id='image-upload'
								disabled={imageFiles.length >= 5}
							/>
							<label
								htmlFor='image-upload'
								className='cursor-pointer flex flex-col items-center gap-2'
							>
								<Upload className='h-12 w-12 text-muted-foreground' />
								<div>
									<p className='font-medium'>Click to upload images</p>
									<p className='text-sm text-muted-foreground'>
										PNG, JPG up to 5MB each (max 5 images)
									</p>
								</div>
							</label>
						</div>

						{/* Image Previews */}
						{imagePreviews.length > 0 && (
							<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4'>
								{imagePreviews.map((preview, index) => (
									<div key={index} className='relative group'>
										<div className='relative w-full h-32 rounded-lg border border-border overflow-hidden'>
											<Image
												src={preview}
												alt={`Preview ${index + 1}`}
												fill
												className='object-cover'
												sizes='(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw'
											/>
										</div>
										<button
											type='button'
											onClick={() => removeImage(index)}
											className='absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity'
											aria-label={`Remove image ${index + 1}`}
										>
											<X className='h-4 w-4' />
										</button>
										{index === 0 && (
											<span className='absolute bottom-2 left-2 px-2 py-1 bg-primary text-primary-foreground text-xs rounded'>
												Cover
											</span>
										)}
									</div>
								))}
							</div>
						)}
					</div>
				</div>

				{/* Basic Information */}
				<div className='bg-card rounded-lg shadow-sm border border-border p-6 space-y-4'>
					<h2 className='text-xl font-semibold border-b border-border pb-2'>
						Basic Information
					</h2>

					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<FormField
							control={form.control}
							name='title'
							render={({ field }) => (
								<FormItem className='md:col-span-2'>
									<FormLabel className='required'>Book Title</FormLabel>
									<FormControl>
										<Input
											placeholder='e.g., To Kill a Mockingbird'
											{...field}
										/>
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
										<Input placeholder='e.g., Harper Lee' {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='isbn'
							render={({ field }) => (
								<FormItem className='md:col-span-2'>
									<FormLabel className='flex items-center gap-2'>
										ISBN
										{(isLookingUp || isFetching) && (
											<Loader2 className='h-3 w-3 animate-spin text-muted-foreground' />
										)}
									</FormLabel>
									<FormControl>
										<div className='relative'>
											<Input
												placeholder='e.g., 9780061120084 - Enter ISBN for auto-fill!'
												{...field}
												maxLength={13}
												className='pr-10'
											/>
											<Search className='absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none' />
										</div>
									</FormControl>
									<FormDescription>
										Enter ISBN-10 or ISBN-13 to auto-fill book details from OpenLibrary + Google Books
									</FormDescription>
									<FormMessage />
									
									{/* Loading State */}
									{(isLookingUp || isFetching) && debouncedIsbn.length >= 10 && (
										<BookPreviewCard
											data={null}
											isLoading={true}
											className='mt-3'
										/>
									)}
									
									{/* Found State - Show Preview */}
									{lookupResult?.found && lookupResult.data && !hasAppliedLookup && !isFetching && (
										<BookPreviewCard
											data={lookupResult.data}
											qualityScore={lookupResult.qualityScore}
											onApply={applyLookupData}
											className='mt-3'
										/>
									)}
									
									{/* Not Found State - Important feedback! */}
									{lookupResult && !lookupResult.found && !isFetching && debouncedIsbn.length >= 10 && (
										<div className='mt-3 rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-950/30 p-4'>
											<div className='flex items-start gap-3'>
												<Search className='h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5' />
												<div>
													<p className='font-medium text-amber-800 dark:text-amber-200'>Book not found in external databases</p>
													<p className='text-sm text-amber-700 dark:text-amber-300 mt-1'>
														This ISBN wasn&apos;t found in OpenLibrary or Google Books. 
														No problem — just fill in the book details manually below.
													</p>
												</div>
											</div>
										</div>
									)}
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='publisher'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Publisher</FormLabel>
									<FormControl>
										<Input placeholder='e.g., HarperCollins' {...field} />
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
									<FormLabel>Publication Year</FormLabel>
									<FormControl>
										<Input
											type='number'
											min={1800}
											max={new Date().getFullYear()}
											placeholder='e.g., 1960'
											{...field}
											onChange={e =>
												field.onChange(
													e.target.value ? parseInt(e.target.value) : undefined,
												)
											}
											value={field.value || ''}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
				</div>

				{/* Category & Condition */}
				<div className='bg-card rounded-lg shadow-sm border border-border p-6 space-y-6'>
					<h2 className='text-xl font-semibold border-b border-border pb-2'>
						Classification
					</h2>

					{/* Category Dropdown */}
					<FormField
						control={form.control}
						name='category'
						render={({ field }) => (
							<FormItem>
								<FormLabel className={categoryFromLookup ? '' : 'required'}>Category</FormLabel>
								<FormControl>
									<select
										{...field}
										disabled={categoryFromLookup || isPending || categoriesLoading}
										className={`w-full px-4 py-2 border border-border rounded-md bg-background transition-all focus:outline-none focus:ring-2 focus:ring-ring max-w-md ${
											categoryFromLookup ? 'opacity-60 cursor-not-allowed' : ''
										}`}
									>
										<option value=''>Select a category...</option>
										{categories.map(cat => (
											<option key={cat.id} value={cat.slug}>
												{cat.name}
											</option>
										))}
									</select>
								</FormControl>
								<FormDescription>
									{categoryFromLookup 
										? 'Category determined from book data (ISBN lookup)' 
										: 'Select the category that best describes this book'}
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Condition Radio Cards */}
					<FormField
						control={form.control}
						name='condition'
						render={({ field }) => (
							<FormItem>
								<FormLabel className='required'>Book Condition</FormLabel>
								<FormDescription>
									Select the condition that best describes your book
								</FormDescription>
								<FormControl>
									<ConditionSelector
										value={field.value}
										onChange={field.onChange}
										disabled={isPending}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Condition Notes */}
					<FormField
						control={form.control}
						name='conditionNotes'
						render={({ field }) => (
							<FormItem>
								<FormLabel>Condition Notes (Optional)</FormLabel>
								<FormControl>
									<Textarea
										placeholder='Describe any specific defects, markings, or issues (e.g., "Small tear on page 42", "Previous owner name on first page", "Slight yellowing on edges")'
										className='resize-y min-h-[80px]'
										{...field}
									/>
								</FormControl>
								<FormDescription>
									{field.value?.length || 0}/500 characters - Be honest about
									any imperfections to avoid disputes
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				{/* Pricing & Stock */}
				<div className='bg-card rounded-lg shadow-sm border border-border p-6 space-y-4'>
					<h2 className='text-xl font-semibold border-b border-border pb-2'>
						Pricing & Inventory
					</h2>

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
												{...field}
												onChange={e =>
													field.onChange(parseFloat(e.target.value) || 0)
												}
												className='pl-7'
											/>
										</div>
									</FormControl>
									{/* Market Price Suggestion */}
									{priceStats && (
										<FormDescription className='flex items-center gap-1.5 text-blue-600'>
											<TrendingUp className='h-3.5 w-3.5' />
											<span>
													Market range: {formatCurrency(priceStats.minPrice)} – {formatCurrency(priceStats.maxPrice)}
													{priceStats.totalListings > 1 && (
														<span className='text-muted-foreground ml-1'>
															(avg {formatCurrency(priceStats.avgPrice)} from {priceStats.totalListings} listings)
													</span>
												)}
											</span>
										</FormDescription>
									)}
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
												{...field}
												value={field.value || ''}
												onChange={e =>
													field.onChange(
														e.target.value
															? parseFloat(e.target.value)
															: undefined,
													)
												}
												className='pl-7'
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
											min={1}
											max={1000}
											placeholder='1'
											{...field}
											onChange={e =>
												field.onChange(parseInt(e.target.value) || 1)
											}
										/>
									</FormControl>
									<FormDescription>
										How many copies do you have?
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
				</div>

				{/* Description */}
				<div className='bg-card rounded-lg shadow-sm border border-border p-6 space-y-4'>
					<h2 className='text-xl font-semibold border-b border-border pb-2'>
						Description
					</h2>

					<FormField
						control={form.control}
						name='description'
						render={({ field }) => (
							<FormItem>
								<FormLabel className='required'>Book Description</FormLabel>
								<FormControl>
									<Textarea
										placeholder='Provide a detailed description of the book condition, any defects, what makes it special, etc.'
										className='min-h-[150px] resize-y'
										{...field}
									/>
								</FormControl>
								<FormDescription>
									{field.value.length}/2000 characters (minimum 50 characters)
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				{/* Action Buttons */}
				<div className='flex flex-col sm:flex-row gap-3 pt-4'>
					<Button
						type='button'
						variant='outline'
						onClick={() => router.back()}
						disabled={isPending}
						className='sm:min-w-[120px]'
					>
						Cancel
					</Button>

					<div className='flex-1 flex flex-col sm:flex-row gap-3 sm:justify-end'>
						{isPending && isSavingDraft ? (
							<LoadingButton
								text='Saving Draft...'
								className='sm:min-w-[160px]'
							/>
						) : (
							<Button
								type='button'
								variant='secondary'
								onClick={handleSaveAsDraft}
								disabled={isPending}
								className='sm:min-w-[160px]'
							>
								<Save className='mr-2 h-4 w-4' />
								Save as Draft
							</Button>
						)}

						{isPending && !isSavingDraft ? (
							<LoadingButton
								text='Publishing...'
								className='sm:min-w-[200px]'
							/>
						) : (
							<Button
								type='button'
								onClick={handlePublish}
								disabled={isPending}
								className='sm:min-w-[200px]'
							>
								Publish Listing
							</Button>
						)}
					</div>
				</div>
			</form>
		</Form>
	)
}


'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import routes from '@/configs/routes'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { useCreatePromotion, useGetSellerListings } from '@/hooks/use-seller'
import type { CreatePromotionDto } from '@/lib/types'
import MultiSelect from '@/components/ui/multi-select'
import { LoadingButton } from '@/components/ui/loading-button'

const CreatePromotionPage = () => {
	const { mutate: createPromotion, isPending } = useCreatePromotion()
	const { data: listingsData, isLoading: loadingListings } =
		useGetSellerListings()

	const listings = listingsData?.result || []

	const [formData, setFormData] = useState<CreatePromotionDto>({
		name: '',
		discountPercentage: 10,
		startDate: '',
		endDate: '',
		appliedBooks: [],
	})

	const [errors, setErrors] = useState<
		Partial<Record<keyof CreatePromotionDto, string>>
	>({})

	const validateForm = (): boolean => {
		const newErrors: Partial<Record<keyof CreatePromotionDto, string>> = {}

		if (!formData.name.trim()) {
			newErrors.name = 'Promotion name is required'
		}

		if (formData.discountPercentage < 5 || formData.discountPercentage > 90) {
			newErrors.discountPercentage = 'Discount must be between 5% and 90%'
		}

		if (!formData.startDate) {
			newErrors.startDate = 'Start date is required'
		}

		if (!formData.endDate) {
			newErrors.endDate = 'End date is required'
		}

		if (formData.startDate && formData.endDate) {
			const start = new Date(formData.startDate)
			const end = new Date(formData.endDate)
			if (end <= start) {
				newErrors.endDate = 'End date must be after start date'
			}
		}

		if (formData.appliedBooks.length === 0) {
			newErrors.appliedBooks = 'Select at least one book'
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()

		if (!validateForm()) return

		createPromotion(formData)
	}

	const bookOptions = listings
		.filter(listing => listing.status === 'active')
		.map(listing => ({
			label: `${listing.title} - $${listing.price}`,
			value: listing.id,
		}))

	if (loadingListings) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<LoadingButton text='Loading...' />
			</div>
		)
	}

	return (
		<div className='container mx-auto px-4 py-8 max-w-3xl'>
			<div className='mb-6'>
				<Link href={routes.seller.promotions}>
					<Button variant='ghost' size='sm'>
						<ArrowLeft className='mr-2 h-4 w-4' />
						Back to Promotions
					</Button>
				</Link>
			</div>

			<div className='bg-card border border-border rounded-lg p-6'>
				<h1 className='text-2xl font-bold mb-2'>Create Promotion</h1>
				<p className='text-muted-foreground mb-6'>
					Set up a time-limited discount for your books
				</p>

				<form onSubmit={handleSubmit} className='space-y-6'>
					{/* Promotion Name */}
					<div>
						<Label htmlFor='name'>Promotion Name *</Label>
						<Input
							id='name'
							placeholder='e.g., Summer Sale, Back to School'
							value={formData.name}
							onChange={e => setFormData({ ...formData, name: e.target.value })}
							className={errors.name ? 'border-red-500' : ''}
						/>
						{errors.name && (
							<p className='text-red-500 text-sm mt-1'>{errors.name}</p>
						)}
					</div>

					{/* Discount Percentage */}
					<div>
						<Label htmlFor='discount'>Discount Percentage * (5% - 90%)</Label>
						<div className='flex items-center gap-2'>
							<Input
								id='discount'
								type='number'
								min={5}
								max={90}
								value={formData.discountPercentage}
								onChange={e =>
									setFormData({
										...formData,
										discountPercentage: parseInt(e.target.value) || 0,
									})
								}
								className={errors.discountPercentage ? 'border-red-500' : ''}
							/>
							<span className='text-muted-foreground text-2xl font-bold'>
								%
							</span>
						</div>
						{errors.discountPercentage && (
							<p className='text-red-500 text-sm mt-1'>
								{errors.discountPercentage}
							</p>
						)}
					</div>

					{/* Date Range */}
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<div>
							<Label htmlFor='startDate'>Start Date *</Label>
							<Input
								id='startDate'
								type='datetime-local'
								value={formData.startDate}
								onChange={e =>
									setFormData({ ...formData, startDate: e.target.value })
								}
								className={errors.startDate ? 'border-red-500' : ''}
							/>
							{errors.startDate && (
								<p className='text-red-500 text-sm mt-1'>{errors.startDate}</p>
							)}
						</div>

						<div>
							<Label htmlFor='endDate'>End Date *</Label>
							<Input
								id='endDate'
								type='datetime-local'
								value={formData.endDate}
								onChange={e =>
									setFormData({ ...formData, endDate: e.target.value })
								}
								className={errors.endDate ? 'border-red-500' : ''}
							/>
							{errors.endDate && (
								<p className='text-red-500 text-sm mt-1'>{errors.endDate}</p>
							)}
						</div>
					</div>

					{/* Apply to Books */}
					<div>
						<Label htmlFor='books'>Apply to Books *</Label>
						<MultiSelect
							label='Select books'
							options={bookOptions}
							value={formData.appliedBooks}
							onChange={(values: string[]) =>
								setFormData({ ...formData, appliedBooks: values })
							}
							error={errors.appliedBooks}
						/>
						<p className='text-sm text-muted-foreground mt-2'>
							Selected {formData.appliedBooks.length} book(s) • Only active
							listings are shown
						</p>
					</div>

					{/* Summary */}
					{formData.name &&
						formData.discountPercentage > 0 &&
						formData.appliedBooks.length > 0 && (
							<div className='bg-muted/50 border border-border rounded-lg p-4'>
								<h3 className='font-semibold mb-2'>Promotion Summary</h3>
								<ul className='space-y-1 text-sm text-muted-foreground'>
									<li>
										<span className='font-medium text-foreground'>
											{formData.discountPercentage}% OFF
										</span>{' '}
										on {formData.appliedBooks.length} book(s)
									</li>
									{formData.startDate && formData.endDate && (
										<li>
											Duration:{' '}
											<span className='font-medium text-foreground'>
												{new Date(formData.startDate).toLocaleDateString()} -{' '}
												{new Date(formData.endDate).toLocaleDateString()}
											</span>
										</li>
									)}
								</ul>
							</div>
						)}

					{/* Action Buttons */}
					<div className='flex gap-3 pt-4'>
						<Button type='submit' disabled={isPending}>
							{isPending ? 'Creating...' : 'Create Promotion'}
						</Button>
						<Link href={routes.seller.promotions}>
							<Button type='button' variant='outline'>
								Cancel
							</Button>
						</Link>
					</div>
				</form>
			</div>
		</div>
	)
}

export default CreatePromotionPage

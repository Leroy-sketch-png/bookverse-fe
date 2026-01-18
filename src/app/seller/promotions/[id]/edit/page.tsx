'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import routes from '@/configs/routes'
import { ArrowLeft, Crown } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useGetPromotion, useUpdatePromotion, useGetSellerListings } from '@/hooks/use-seller'
import MultiSelect from '@/components/ui/multi-select'
import { LoadingButton } from '@/components/ui/loading-button'
import { UpdatePromotionDto } from '@/lib/@types'
import { formatCurrency } from '@/lib/utils'
import { useUserStore, useAuthStore } from '@/store'
import { useGetMe } from '@/hooks/use-get-me'
import { useRouter, useParams } from 'next/navigation'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'

const EditPromotionPage = () => {
	const params = useParams()
	const promotionId = parseInt(params.id as string, 10)

	const { setUser } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()
	
	// Use fresh API data for role check
	const { data: freshUserData, isLoading: userLoading } = useGetMe(hasHydrated && isLoggedIn === true)
	
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])
	
	const user = freshUserData?.result

	// Auth guard - redirect to login if not authenticated
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	const { data: promotionData, isLoading: loadingPromotion, error: promotionError } = useGetPromotion(promotionId)
	const { mutate: updatePromotion, isPending } = useUpdatePromotion()
	const { data: listingsData, isLoading: loadingListings } = useGetSellerListings()

	const promotion = promotionData?.result
	const listings = listingsData?.result || []

	const [formData, setFormData] = useState<UpdatePromotionDto>({
		name: '',
		type: 'PERCENTAGE',
		value: 10,
		startDate: '',
		endDate: '',
		applicableListingIds: [],
		status: 'ACTIVE',
	})

	const [errors, setErrors] = useState<Partial<Record<keyof UpdatePromotionDto, string>>>({})
	const [initialized, setInitialized] = useState(false)

	// Initialize form with promotion data once loaded
	useEffect(() => {
		if (promotion && !initialized) {
			setFormData({
				name: promotion.name || '',
				type: promotion.type || 'PERCENTAGE',
				value: promotion.value || 10,
				startDate: promotion.startDate ? formatDateTimeLocal(promotion.startDate) : '',
				endDate: promotion.endDate ? formatDateTimeLocal(promotion.endDate) : '',
				applicableListingIds: promotion.applicableListingIds || [],
				status: promotion.status === 'ACTIVE' || promotion.status === 'PAUSED' ? promotion.status : 'ACTIVE',
			})
			setInitialized(true)
		}
	}, [promotion, initialized])

	// Format ISO date to datetime-local input format
	function formatDateTimeLocal(isoDate: string): string {
		const date = new Date(isoDate)
		const year = date.getFullYear()
		const month = String(date.getMonth() + 1).padStart(2, '0')
		const day = String(date.getDate()).padStart(2, '0')
		const hours = String(date.getHours()).padStart(2, '0')
		const minutes = String(date.getMinutes()).padStart(2, '0')
		return `${year}-${month}-${day}T${hours}:${minutes}`
	}

	// Loading state while hydrating
	if (!hasHydrated) return <Loading />

	// PRO seller guard
	if (!user || user.accountType !== 'PRO_SELLER') {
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

				<div className='text-center py-16 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200'>
					<Crown className='w-16 h-16 mx-auto mb-4 text-amber-500' />
					<h2 className='text-2xl font-bold mb-2'>PRO Feature</h2>
					<p className='text-muted-foreground mb-6 max-w-md mx-auto'>
						Managing promotions is a PRO seller feature. Upgrade to PRO to run discounts,
						boost sales, and access advanced seller tools.
					</p>
					<Link href={routes.seller.upgradeToPro}>
						<Button className='bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600'>
							<Crown className='mr-2 h-4 w-4' />
							Upgrade to PRO
						</Button>
					</Link>
				</div>
			</div>
		)
	}

	// Loading promotion data
	if (loadingPromotion || loadingListings) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<LoadingButton text='Loading promotion...' />
			</div>
		)
	}

	// Promotion not found
	if (promotionError || !promotion) {
		return <NotFoundPage />
	}

	const validateForm = (): boolean => {
		const newErrors: Partial<Record<keyof UpdatePromotionDto, string>> = {}

		if (!formData.name?.trim()) {
			newErrors.name = 'Promotion name is required'
		}

		if (formData.value !== undefined && (formData.value < 5 || formData.value > 90)) {
			newErrors.value = 'Discount must be between 5% and 90%'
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

		if (!formData.applicableListingIds || formData.applicableListingIds.length === 0) {
			newErrors.applicableListingIds = 'Select at least one book'
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()

		if (!validateForm()) return

		updatePromotion({ id: promotionId, data: formData })
	}

	const bookOptions = listings
		.filter(listing => listing.status === 'ACTIVE')
		.map(listing => ({
			label: `${listing.title} - ${formatCurrency(listing.price)}`,
			value: listing.id,
		}))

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
				<h1 className='text-2xl font-bold mb-2'>Edit Promotion</h1>
				<p className='text-muted-foreground mb-6'>
					Update your promotion settings
				</p>

				<form onSubmit={handleSubmit} className='space-y-6'>
					{/* Status Toggle */}
					<div className='flex items-center gap-4 p-4 bg-muted/50 rounded-lg'>
						<Label>Status:</Label>
						<div className='flex gap-2'>
							<Button
								type='button'
								size='sm'
								variant={formData.status === 'ACTIVE' ? 'default' : 'outline'}
								onClick={() => setFormData({ ...formData, status: 'ACTIVE' })}
							>
								Active
							</Button>
							<Button
								type='button'
								size='sm'
								variant={formData.status === 'PAUSED' ? 'default' : 'outline'}
								onClick={() => setFormData({ ...formData, status: 'PAUSED' })}
							>
								Paused
							</Button>
						</div>
					</div>

					{/* Promotion Name */}
					<div>
						<Label htmlFor='name'>Promotion Name *</Label>
						<Input
							id='name'
							placeholder='e.g., Summer Sale, Back to School'
							value={formData.name}
							onChange={e => setFormData({ ...formData, name: e.target.value })}
							className={errors.name ? 'border-error' : ''}
						/>
						{errors.name && (
							<p className='text-error text-sm mt-1'>{errors.name}</p>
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
								value={formData.value}
								onChange={e => {
									// Clamp value between 0 and 100 to prevent invalid input
									let value = parseInt(e.target.value) || 0
									value = Math.max(0, Math.min(100, value))
									setFormData({
										...formData,
										value,
									})
								}}
								className={errors.value ? 'border-error' : ''}
							/>
							<span className='text-muted-foreground text-2xl font-bold'>
								%
							</span>
						</div>
						{errors.value && (
							<p className='text-error text-sm mt-1'>{errors.value}</p>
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
								className={errors.startDate ? 'border-error' : ''}
							/>
							{errors.startDate && (
								<p className='text-error text-sm mt-1'>{errors.startDate}</p>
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
								className={errors.endDate ? 'border-error' : ''}
							/>
							{errors.endDate && (
								<p className='text-error text-sm mt-1'>{errors.endDate}</p>
							)}
						</div>
					</div>

					{/* Apply to Books */}
					<div>
						<Label htmlFor='books'>Apply to Books *</Label>
						<MultiSelect
							label='Select books'
							options={bookOptions}
							value={formData.applicableListingIds || []}
							onChange={(values) =>
								setFormData({ ...formData, applicableListingIds: values })
							}
							error={errors.applicableListingIds}
							showOther={false}
						/>
						<p className='text-sm text-muted-foreground mt-2'>
							Selected {formData.applicableListingIds?.length || 0} book(s) • Only active
							listings are shown
						</p>
					</div>

					{/* Summary */}
					{formData.name &&
						formData.value &&
						formData.value > 0 &&
						formData.applicableListingIds &&
						formData.applicableListingIds.length > 0 && (
							<div className='bg-muted/50 border border-border rounded-lg p-4'>
								<h3 className='font-semibold mb-2'>Promotion Summary</h3>
								<ul className='space-y-1 text-sm text-muted-foreground'>
									<li>
										<span className='font-medium text-foreground'>
											{formData.value}% OFF
										</span>{' '}
										on {formData.applicableListingIds.length} book(s)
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
									<li>
										Status:{' '}
										<span className={`font-medium ${formData.status === 'ACTIVE' ? 'text-green-600' : 'text-amber-600'}`}>
											{formData.status}
										</span>
									</li>
								</ul>
							</div>
						)}

					{/* Action Buttons */}
					<div className='flex gap-3 pt-4'>
						<Button type='submit' disabled={isPending}>
							{isPending ? 'Saving...' : 'Save Changes'}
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

export default EditPromotionPage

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
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState } from 'react'
import { Upload, X } from 'lucide-react'
import { useApplyForProSeller } from '@/hooks/use-seller'

const proApplicationSchema = z.object({
	businessName: z
		.string()
		.min(3, 'Business name must be at least 3 characters')
		.max(100, 'Business name must be less than 100 characters'),
	businessAddress: z
		.string()
		.min(10, 'Business address must be at least 10 characters')
		.max(200, 'Business address must be less than 200 characters'),
	businessPhone: z
		.string()
		.regex(/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/, 'Invalid phone number format')
		.min(10, 'Phone number must be at least 10 digits')
		.max(20, 'Phone number must be less than 20 characters'),
	taxId: z
		.string()
		.min(8, 'Tax ID must be at least 8 characters')
		.max(20, 'Tax ID must be less than 20 characters'),
	businessLicenseNumber: z
		.string()
		.max(50, 'License number must be less than 50 characters')
		.optional()
		.or(z.literal('')),
	businessDescription: z
		.string()
		.min(50, 'Description must be at least 50 characters')
		.max(1000, 'Description must be less than 1000 characters'),
	yearsInBusiness: z
		.number()
		.int()
		.min(0, 'Years must be 0 or greater')
		.max(100, 'Years must be less than 100')
		.optional()
		.or(z.literal(undefined)),
	monthlyInventory: z
		.number()
		.int()
		.min(0, 'Inventory must be 0 or greater')
		.max(100000, 'Inventory must be less than 100,000')
		.optional()
		.or(z.literal(undefined)),
})

type ProApplicationFormData = z.infer<typeof proApplicationSchema>

export default function ProSellerApplicationForm() {
	const [documents, setDocuments] = useState<File[]>([])
	const { mutate: applyForPro, isPending } = useApplyForProSeller()

	const form = useForm<ProApplicationFormData>({
		resolver: zodResolver(proApplicationSchema),
		defaultValues: {
			businessName: '',
			businessAddress: '',
			businessPhone: '',
			taxId: '',
			businessLicenseNumber: '',
			businessDescription: '',
			yearsInBusiness: undefined,
			monthlyInventory: undefined,
		},
	})

	const handleDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(e.target.files || [])
		if (files.length + documents.length > 5) {
			alert('Maximum 5 documents allowed')
			return
		}
		setDocuments(prev => [...prev, ...files])
		e.target.value = ''
	}

	const removeDocument = (index: number) => {
		setDocuments(prev => prev.filter((_, i) => i !== index))
	}

	const onSubmit = async (data: ProApplicationFormData) => {
		applyForPro({
			businessName: data.businessName,
			businessAddress: data.businessAddress,
			businessPhone: data.businessPhone,
			taxId: data.taxId,
			businessLicenseNumber: data.businessLicenseNumber,
			businessDescription: data.businessDescription,
			yearsInBusiness: data.yearsInBusiness,
			monthlyInventory: data.monthlyInventory,
			documents: documents.length > 0 ? documents : undefined,
		})
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
				{/* Business Information */}
				<div className='space-y-4'>
					<h2 className='text-xl font-semibold border-b border-border pb-2'>
						Business Information
					</h2>

					<FormField
						control={form.control}
						name='businessName'
						render={({ field }) => (
							<FormItem>
								<FormLabel className='required'>Business Name</FormLabel>
								<FormControl>
									<Input
										placeholder='ABC Books Trading Co.'
										{...field}
										className='transition-all'
									/>
								</FormControl>
								<FormDescription>
									Legal name of your business entity
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name='taxId'
						render={({ field }) => (
							<FormItem>
								<FormLabel className='required'>Tax ID / EIN</FormLabel>
								<FormControl>
									<Input
										placeholder='XX-XXXXXXX'
										{...field}
										className='transition-all'
									/>
								</FormControl>
								<FormDescription>
									Business tax identification number
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name='businessLicenseNumber'
						render={({ field }) => (
							<FormItem>
								<FormLabel>Business License Number</FormLabel>
								<FormControl>
									<Input
										placeholder='Optional'
										{...field}
										className='transition-all'
									/>
								</FormControl>
								<FormDescription>
									If applicable in your jurisdiction
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name='businessAddress'
						render={({ field }) => (
							<FormItem>
								<FormLabel className='required'>Business Address</FormLabel>
								<FormControl>
									<Textarea
										placeholder='Street, City, State, ZIP Code'
										className='min-h-[80px] resize-y transition-all'
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name='businessPhone'
						render={({ field }) => (
							<FormItem>
								<FormLabel className='required'>Business Phone</FormLabel>
								<FormControl>
									<Input
										placeholder='+1 (555) 123-4567'
										{...field}
										className='transition-all'
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				{/* Business Details */}
				<div className='space-y-4'>
					<h2 className='text-xl font-semibold border-b border-border pb-2'>
						Business Details
					</h2>

					<FormField
						control={form.control}
						name='businessDescription'
						render={({ field }) => (
							<FormItem>
								<FormLabel className='required'>Business Description</FormLabel>
								<FormControl>
									<Textarea
										placeholder='Tell us about your book business, specializations, target market...'
										className='min-h-[120px] resize-y transition-all'
										{...field}
									/>
								</FormControl>
								<FormDescription>
									{field.value.length}/1000 characters (minimum 50)
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>

					<div className='grid sm:grid-cols-2 gap-4'>
						<FormField
							control={form.control}
							name='yearsInBusiness'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Years in Business</FormLabel>
									<FormControl>
										<Input
											type='number'
											min={0}
											max={100}
											placeholder='0'
											{...field}
											onChange={e => {
												const val = e.target.value
												field.onChange(val === '' ? undefined : Number(val))
											}}
											value={field.value ?? ''}
											className='transition-all'
										/>
									</FormControl>
									<FormDescription>Optional</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='monthlyInventory'
							render={({ field }) => (
								<FormItem>
									<FormLabel>Monthly Inventory (Books)</FormLabel>
									<FormControl>
										<Input
											type='number'
											min={0}
											max={100000}
											placeholder='0'
											{...field}
											onChange={e => {
												const val = e.target.value
												field.onChange(val === '' ? undefined : Number(val))
											}}
											value={field.value ?? ''}
											className='transition-all'
										/>
									</FormControl>
									<FormDescription>Optional</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
				</div>

				{/* Document Upload */}
				<div className='space-y-4'>
					<h2 className='text-xl font-semibold border-b border-border pb-2'>
						Supporting Documents
					</h2>
					<p className='text-sm text-muted-foreground'>
						Upload business license, tax documents, or proof of business
						registration (optional, max 5 files)
					</p>

					<div className='border-2 border-dashed border-border rounded-lg p-6 bg-muted/10'>
						<input
							type='file'
							id='documents'
							accept='.pdf,.jpg,.jpeg,.png'
							multiple
							onChange={handleDocumentUpload}
							className='hidden'
						/>
						<label
							htmlFor='documents'
							className='cursor-pointer flex flex-col items-center gap-2'
						>
							<Upload className='h-10 w-10 text-muted-foreground' />
							<div className='text-center'>
								<p className='font-medium'>Click to upload documents</p>
								<p className='text-sm text-muted-foreground'>
									PDF, JPG, PNG (max 5 files, 10MB each)
								</p>
							</div>
						</label>
					</div>

					{documents.length > 0 && (
						<div className='space-y-2'>
							<p className='text-sm font-medium'>
								Uploaded Documents ({documents.length}/5)
							</p>
							{documents.map((doc, index) => (
								<div
									key={index}
									className='flex items-center justify-between bg-muted p-3 rounded-lg'
								>
									<span className='text-sm truncate flex-1'>{doc.name}</span>
									<button
										type='button'
										onClick={() => removeDocument(index)}
										className='text-red-600 hover:text-red-700 ml-2'
										aria-label={`Remove document ${doc.name}`}
									>
										<X className='h-4 w-4' />
									</button>
								</div>
							))}
						</div>
					)}
				</div>

				{/* Submit */}
				<div className='pt-4'>
					<p className='text-sm text-muted-foreground mb-4'>
						By submitting this application, you agree to Bookverse PRO seller
						terms and conditions. Your application will be reviewed within 2-3
						business days.
					</p>
					{isPending ? (
						<LoadingButton
							text='Submitting Application...'
							className='w-full'
						/>
					) : (
						<Button type='submit' className='w-full' size='lg'>
							Submit PRO Application
						</Button>
					)}
				</div>
			</form>
		</Form>
	)
}

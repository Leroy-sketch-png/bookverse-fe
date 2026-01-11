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
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useRegisterSeller } from '@/hooks/use-seller'

const sellerOnboardingSchema = z.object({
	shopName: z
		.string()
		.min(3, 'Shop name must be at least 3 characters')
		.max(50, 'Shop name must be less than 50 characters'),
	shopDescription: z
		.string()
		.min(20, 'Description must be at least 20 characters')
		.max(500, 'Description must be less than 500 characters'),
	returnPolicy: z
		.string()
		.min(20, 'Return policy must be at least 20 characters')
		.max(500, 'Return policy must be less than 500 characters'),
	shippingPolicy: z
		.string()
		.min(20, 'Shipping policy must be at least 20 characters')
		.max(500, 'Shipping policy must be less than 500 characters'),
	responseTime: z.enum(['within_1_hour', 'within_6_hours', 'within_24_hours'], {
		message: 'Please select your expected response time',
	}),
	termsAccepted: z.boolean().refine(val => val === true, {
		message: 'You must accept the seller terms and conditions',
	}),
})

type SellerOnboardingFormData = z.infer<typeof sellerOnboardingSchema>

export default function SellerOnboardingForm() {
	const { mutate: registerSeller, isPending } = useRegisterSeller()

	const form = useForm<SellerOnboardingFormData>({
		resolver: zodResolver(sellerOnboardingSchema),
		defaultValues: {
			shopName: '',
			shopDescription: '',
			returnPolicy: '',
			shippingPolicy: '',
			responseTime: 'within_24_hours',
			termsAccepted: false,
		},
	})

	const onSubmit = (data: SellerOnboardingFormData) => {
		registerSeller(data)
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
				<div className='bg-card rounded-lg shadow-lg p-6 space-y-6'>
					{/* Shop Information Section */}
					<div className='space-y-4'>
						<h2 className='text-xl font-semibold border-b border-border pb-2'>
							Shop Information
						</h2>

						<FormField
							control={form.control}
							name='shopName'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='required'>Shop Name</FormLabel>
									<FormControl>
										<Input
											placeholder='e.g., BookLover Store'
											{...field}
											className='transition-all'
										/>
									</FormControl>
									<FormDescription>
										Choose a unique name for your shop
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='shopDescription'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='required'>Shop Description</FormLabel>
									<FormControl>
										<Textarea
											placeholder='Describe your shop and what types of books you sell...'
											className='min-h-[120px] resize-y transition-all'
											{...field}
										/>
									</FormControl>
									<FormDescription>
										{field.value.length}/500 characters
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Policies Section */}
					<div className='space-y-4'>
						<h2 className='text-xl font-semibold border-b border-border pb-2'>
							Shop Policies
						</h2>

						<FormField
							control={form.control}
							name='returnPolicy'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='required'>Return Policy</FormLabel>
									<FormControl>
										<Textarea
											placeholder='Explain your return and refund policy...'
											className='min-h-[100px] resize-y transition-all'
											{...field}
										/>
									</FormControl>
									<FormDescription>
										{field.value.length}/500 characters
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='shippingPolicy'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='required'>Shipping Policy</FormLabel>
									<FormControl>
										<Textarea
											placeholder='Describe your shipping methods and estimated delivery times...'
											className='min-h-[100px] resize-y transition-all'
											{...field}
										/>
									</FormControl>
									<FormDescription>
										{field.value.length}/500 characters
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name='responseTime'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='required'>
										Typical Response Time
									</FormLabel>
									<Select
										onValueChange={field.onChange}
										defaultValue={field.value}
									>
										<FormControl>
											<SelectTrigger className='w-full'>
												<SelectValue placeholder='Select response time' />
											</SelectTrigger>
										</FormControl>
										<SelectContent>
											<SelectItem value='within_1_hour'>Within 1 hour</SelectItem>
											<SelectItem value='within_6_hours'>Within 6 hours</SelectItem>
											<SelectItem value='within_24_hours'>Within 24 hours</SelectItem>
										</SelectContent>
									</Select>
									<FormDescription>
										How quickly can customers expect responses?
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Terms and Conditions */}
					<div className='space-y-4'>
						<FormField
							control={form.control}
							name='termsAccepted'
							render={({ field }) => (
								<FormItem className='flex flex-row items-start space-x-3 space-y-0 rounded-md border border-border p-4'>
									<FormControl>
										<input
											type='checkbox'
											checked={field.value}
											onChange={field.onChange}
											className='h-4 w-4 mt-1 rounded border-border text-primary focus:ring-2 focus:ring-ring'
										/>
									</FormControl>
									<div className='space-y-1 leading-none'>
										<FormLabel className='required'>
											I accept the Seller Terms and Conditions
										</FormLabel>
										<FormDescription>
											By checking this box, you agree to Bookverse&apos;s seller
											terms, including commission rates and platform policies.
										</FormDescription>
										<FormMessage />
									</div>
								</FormItem>
							)}
						/>
					</div>

					{/* Action Buttons */}
					<div className='flex gap-3 pt-4'>
						{isPending ? (
							<LoadingButton text='Registering...' className='w-full' />
						) : (
							<Button type='submit' className='w-full'>
								Complete Registration
							</Button>
						)}
					</div>
				</div>
			</form>
		</Form>
	)
}

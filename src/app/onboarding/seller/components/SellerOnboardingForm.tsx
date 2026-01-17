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
import { cn } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, Check, Store, FileText, Shield } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useRegisterSeller } from '@/hooks/use-seller'
import { useFormShortcut } from '@/hooks/use-form-shortcut'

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

const STEPS = [
	{ id: 1, title: 'Shop Info', icon: Store, fields: ['shopName', 'shopDescription'] as const },
	{ id: 2, title: 'Policies', icon: FileText, fields: ['returnPolicy', 'shippingPolicy', 'responseTime'] as const },
	{ id: 3, title: 'Terms', icon: Shield, fields: ['termsAccepted'] as const },
]

export default function SellerOnboardingForm() {
	const [currentStep, setCurrentStep] = useState(1)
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
		mode: 'onChange', // Enable real-time validation for step navigation
	})

	const onSubmit = (data: SellerOnboardingFormData) => {
		registerSeller(data)
	}

	// Validate current step fields before advancing
	const validateStep = async (step: number) => {
		const stepConfig = STEPS[step - 1]
		const result = await form.trigger(stepConfig.fields as any)
		return result
	}

	const handleNext = async () => {
		const isValid = await validateStep(currentStep)
		if (isValid && currentStep < STEPS.length) {
			setCurrentStep(prev => prev + 1)
		}
	}

	const handlePrev = () => {
		if (currentStep > 1) {
			setCurrentStep(prev => prev - 1)
		}
	}

	// Keyboard shortcut: Ctrl+Enter to advance step or submit
	const { handleKeyDown } = useFormShortcut(async () => {
		if (currentStep < STEPS.length) {
			await handleNext()
		} else {
			form.handleSubmit(onSubmit)()
		}
	})

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} onKeyDown={handleKeyDown} className='space-y-6'>
				{/* Progress Indicator */}
				<div className='bg-card rounded-lg shadow-lg p-6'>
					<div className='flex items-center justify-between mb-2'>
						{STEPS.map((step, index) => (
							<div key={step.id} className='flex items-center flex-1'>
								{/* Step Circle */}
								<div className='flex flex-col items-center'>
									<div
										className={cn(
											'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all',
											currentStep > step.id
												? 'bg-primary border-primary text-primary-foreground'
												: currentStep === step.id
													? 'border-primary text-primary bg-primary/10'
													: 'border-muted-foreground/30 text-muted-foreground'
										)}
									>
										{currentStep > step.id ? (
											<Check className='w-5 h-5' />
										) : (
											<step.icon className='w-5 h-5' />
										)}
									</div>
									<span
										className={cn(
											'text-xs mt-1 font-medium',
											currentStep >= step.id
												? 'text-primary'
												: 'text-muted-foreground'
										)}
									>
										{step.title}
									</span>
								</div>
								{/* Connector Line */}
								{index < STEPS.length - 1 && (
									<div
										className={cn(
											'flex-1 h-0.5 mx-2 transition-all',
											currentStep > step.id ? 'bg-primary' : 'bg-muted-foreground/30'
										)}
									/>
								)}
							</div>
						))}
					</div>
					<p className='text-sm text-muted-foreground text-center mt-4'>
						Step {currentStep} of {STEPS.length}
					</p>
				</div>

				<div className='bg-card rounded-lg shadow-lg p-6 space-y-6'>
					{/* Step 1: Shop Information */}
					{currentStep === 1 && (
						<div className='space-y-4 animate-in fade-in slide-in-from-right-4 duration-300'>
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
												autoFocus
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
					)}

					{/* Step 2: Shop Policies */}
					{currentStep === 2 && (
						<div className='space-y-4 animate-in fade-in slide-in-from-right-4 duration-300'>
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
												autoFocus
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
											How quickly can customers expect a reply? This is shown on your shop profile and affects buyer trust. 
											Faster response times typically lead to higher conversion rates.
										</FormDescription>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					)}

					{/* Step 3: Terms and Conditions */}
					{currentStep === 3 && (
						<div className='space-y-4 animate-in fade-in slide-in-from-right-4 duration-300'>
							<h2 className='text-xl font-semibold border-b border-border pb-2'>
								Terms and Conditions
							</h2>

							<div className='bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground space-y-2'>
								<p>By becoming a seller on Bookverse, you agree to:</p>
								<ul className='list-disc list-inside space-y-1'>
									<li>Maintain accurate inventory and pricing</li>
									<li>Ship orders within the stated timeframe</li>
									<li>Respond to customer inquiries promptly</li>
									<li>Accept our standard 10% commission on sales</li>
									<li>Follow all platform policies and guidelines</li>
								</ul>
							</div>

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
					)}

					{/* Navigation Buttons */}
					<div className='flex gap-3 pt-4'>
						{currentStep > 1 && (
							<Button
								type='button'
								variant='outline'
								onClick={handlePrev}
								className='flex-1'
							>
								<ArrowLeft className='w-4 h-4 mr-2' />
								Back
							</Button>
						)}
						
						{currentStep < STEPS.length ? (
							<Button
								type='button'
								onClick={handleNext}
								className='flex-1'
							>
								Next
								<ArrowRight className='w-4 h-4 ml-2' />
							</Button>
						) : isPending ? (
							<LoadingButton text='Registering...' className='flex-1' />
						) : (
							<Button type='submit' className='flex-1'>
								<Check className='w-4 h-4 mr-2' />
								Complete Registration
							</Button>
						)}
					</div>
				</div>
			</form>
		</Form>
	)
}
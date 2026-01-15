'use client'

import { CheckCircleIcon } from 'lucide-react'
import Link from 'next/link'
import { SessionTimer } from './SessionTimer'

interface CheckoutStepsProps {
	currentStep: number
	expiresAt?: string // P5 #155: Session expiration for countdown timer
}

const steps = [
	{ id: 1, name: 'Shipping', href: '/home/checkout/shipping' },
	{ id: 2, name: 'Payment', href: '/home/checkout/payment' },
	{ id: 3, name: 'Confirmation', href: '/home/checkout/confirmation' },
]

export default function CheckoutSteps({ currentStep, expiresAt }: CheckoutStepsProps) {
	return (
		<div className='mb-6 md:mb-8'>
			<div className='flex justify-between items-center mb-4'>
				<h1 className='text-2xl sm:text-3xl font-bold text-charcoal'>
					Checkout
				</h1>
				{/* P5 #155: Show countdown timer when session has expiration */}
				{expiresAt && <SessionTimer expiresAt={expiresAt} />}
			</div>

			<div className='bg-white rounded-lg shadow-sm p-4'>
				<div className='flex justify-between items-center'>
					{steps.map((step, index) => {
						// P1 #17: Make completed steps clickable
						const isCompleted = currentStep > step.id
						const isCurrent = currentStep === step.id
						const isClickable = isCompleted // Only completed steps are clickable

						const StepContent = (
							<>
								<div
									className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
										currentStep >= step.id
											? 'bg-burgundy text-white'
											: 'bg-linen text-walnut'
									} ${isClickable ? 'hover:bg-burgundy/90 cursor-pointer' : ''}`}
								>
									{isCompleted ? (
										<CheckCircleIcon className='w-4 h-4' />
									) : (
										step.id
									)}
								</div>
								<span
									className={`text-xs mt-2 font-medium ${
										currentStep >= step.id
											? 'text-burgundy'
											: 'text-parchment0'
									} ${isClickable ? 'hover:underline' : ''}`}
								>
									{step.name}
								</span>
							</>
						)

						return (
							<div key={step.id} className='flex items-center flex-1'>
								{isClickable ? (
									<Link href={step.href} className='flex flex-col items-center flex-1'>
										{StepContent}
									</Link>
								) : (
									<div className='flex flex-col items-center flex-1'>
										{StepContent}
									</div>
								)}
								{index < steps.length - 1 && (
									<div
										className={`flex-1 h-0.5 mx-2 ${
											currentStep > step.id ? 'bg-burgundy' : 'bg-linen'
										}`}
									/>
								)}
							</div>
						)
					})}
				</div>
			</div>
		</div>
	)
}

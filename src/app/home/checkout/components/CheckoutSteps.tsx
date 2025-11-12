'use client'

import { CheckCircleIcon } from 'lucide-react'

interface CheckoutStepsProps {
	currentStep: number
}

const steps = [
	{ id: 1, name: 'Shipping', href: '/checkout/shipping' },
	{ id: 2, name: 'Payment', href: '/checkout/payment' },
	{ id: 3, name: 'Confirmation', href: '/checkout/confirmation' },
]

export default function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
	return (
		<div className='mb-6 md:mb-8'>
			<div className='flex justify-between items-center mb-4'>
				<h1 className='text-2xl sm:text-3xl font-bold text-slate-800'>
					Checkout
				</h1>
			</div>

			<div className='bg-white rounded-lg shadow-sm p-4'>
				<div className='flex justify-between items-center'>
					{steps.map((step, index) => (
						<div key={step.id} className='flex items-center flex-1'>
							<div className='flex flex-col items-center flex-1'>
								<div
									className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
										currentStep >= step.id
											? 'bg-indigo-600 text-white'
											: 'bg-slate-200 text-slate-600'
									}`}
								>
									{currentStep > step.id ? (
										<CheckCircleIcon className='w-4 h-4' />
									) : (
										step.id
									)}
								</div>
								<span
									className={`text-xs mt-2 font-medium ${
										currentStep >= step.id
											? 'text-indigo-600'
											: 'text-slate-500'
									}`}
								>
									{step.name}
								</span>
							</div>
							{index < steps.length - 1 && (
								<div
									className={`flex-1 h-0.5 mx-2 ${
										currentStep > step.id ? 'bg-indigo-600' : 'bg-slate-200'
									}`}
								/>
							)}
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

'use client'
import { useEffect, useState } from 'react'
import { useStep } from 'usehooks-ts'
import { useMutation } from '@tanstack/react-query'
import { requestForgotPasswordOtp } from '@/services'
import { handleAxiosError } from '@/lib/utils'
import { toast } from 'react-toastify'
import Step1 from './Step1'
import Step2 from './Step2'
import Loader from '@/components/ui/loader'

interface ForgotPasswordFormProps {
	prefilledEmail?: string
}

const ForgotPasswordForm = ({ prefilledEmail = '' }: ForgotPasswordFormProps) => {
	const [currentStep, { goToNextStep, goToPrevStep, setStep }] = useStep(2)
	const [email, setEmail] = useState<string>(prefilledEmail)
	const [autoTriggered, setAutoTriggered] = useState(false)

	// Mutation for auto-triggering OTP when email is prefilled
	const { mutate: autoRequestOtp, isPending } = useMutation({
		mutationFn: (email: string) => requestForgotPasswordOtp(email),
		onSuccess: () => {
			toast.success('Please check your email to enter the OTP code.', {
				position: 'bottom-right',
			})
			setStep(2) // Go directly to step 2
		},
		onError: (error) => {
			handleAxiosError(error)
			setStep(1) // Fall back to step 1 on error
		},
	})

	// Auto-trigger OTP request if email is prefilled (from login page token)
	useEffect(() => {
		if (prefilledEmail && !autoTriggered) {
			setAutoTriggered(true)
			autoRequestOtp(prefilledEmail)
		}
	}, [prefilledEmail, autoTriggered, autoRequestOtp])

	// Show loader while auto-requesting
	if (isPending) {
		return <Loader />
	}

	return (
		<div className='relative'>
			{currentStep === 1 ? (
				<Step1
					onNextStep={email => {
						setEmail(email)
						goToNextStep()
					}}
				/>
			) : (
				<Step2 email={email} onPrevStep={() => goToPrevStep()} />
			)}
		</div>
	)
}

export default ForgotPasswordForm

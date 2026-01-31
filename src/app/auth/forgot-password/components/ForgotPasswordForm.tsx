'use client'
import { useState } from 'react'
import { useStep } from 'usehooks-ts'
import Step1 from './Step1'
import Step2 from './Step2'

interface ForgotPasswordFormProps {
	prefilledEmail?: string
}

const ForgotPasswordForm = ({ prefilledEmail = '' }: ForgotPasswordFormProps) => {
	const [currentStep, { goToNextStep, goToPrevStep }] = useStep(2)
	const [email, setEmail] = useState<string>(prefilledEmail)

	return (
		<div className='relative'>
			{currentStep === 1 ? (
				<Step1
					initialEmail={prefilledEmail}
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

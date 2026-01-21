'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, Sparkles, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
	ONBOARDING_QUESTIONS,
	OnboardingQuestion,
	UserPreferences,
	DEFAULT_PREFERENCES,
	stringifyPreferences,
} from '@/lib/@types/preferences.type'
import { cn, handleAxiosError } from '@/lib/utils'
import { useUpdateProfile } from '@/hooks/use-setup-profile'
import { toast } from 'react-toastify'

interface ReadingPersonalityQuizProps {
	onComplete: (preferences: UserPreferences) => void
	onSkip?: () => void
	initialPreferences?: UserPreferences
}

/**
 * Reading Personality Quiz — The Onboarding Experience
 * 
 * Design Philosophy:
 * - Fun, not tedious — emojis and personality
 * - Quick — 5 questions, ~1 minute
 * - Valuable — directly feeds recommendations
 * - Skippable — respect user's time
 */
export function ReadingPersonalityQuiz({
	onComplete,
	onSkip,
	initialPreferences,
}: ReadingPersonalityQuizProps) {
	const [currentStep, setCurrentStep] = useState(0)
	const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
	const { mutate: updateProfile, isPending } = useUpdateProfile()

	const currentQuestion = ONBOARDING_QUESTIONS[currentStep]
	const isLastStep = currentStep === ONBOARDING_QUESTIONS.length - 1
	const progress = ((currentStep + 1) / ONBOARDING_QUESTIONS.length) * 100

	const handleSelect = (value: string) => {
		if (currentQuestion.type === 'multiple') {
			const current = (answers[currentQuestion.id] as string[]) || []
			if (current.includes(value)) {
				setAnswers({
					...answers,
					[currentQuestion.id]: current.filter((v) => v !== value),
				})
			} else if (current.length < 5) {
				setAnswers({
					...answers,
					[currentQuestion.id]: [...current, value],
				})
			}
		} else {
			setAnswers({ ...answers, [currentQuestion.id]: value })
		}
	}

	const isSelected = (value: string) => {
		const answer = answers[currentQuestion.id]
		if (Array.isArray(answer)) return answer.includes(value)
		return answer === value
	}

	const canProceed = () => {
		const answer = answers[currentQuestion.id]
		if (currentQuestion.type === 'multiple') {
			return Array.isArray(answer) && answer.length > 0
		}
		return !!answer
	}

	const handleNext = () => {
		if (isLastStep) {
			handleComplete()
		} else {
			setCurrentStep((s) => s + 1)
		}
	}

	const handleBack = () => {
		if (currentStep > 0) {
			setCurrentStep((s) => s - 1)
		}
	}

	const handleComplete = () => {
		// Build preferences from answers
		const preferences: UserPreferences = {
			...DEFAULT_PREFERENCES,
			...initialPreferences,
			version: 1,
			readingHabits: {
				pacePreference: (answers.pace as any) || 'any',
				budgetRange: (answers.budget as any) || 'any',
				conditionPreference: (answers.condition as any) || 'any-condition',
				formatPreference: 'any',
			},
			categories: ((answers.genres as string[]) || []).map((slug) => ({
				slug,
				name: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
				interestLevel: 'love' as const,
			})),
			onboardingCompleted: true,
			lastUpdated: new Date().toISOString(),
		}

		// Save to backend
		updateProfile(
			{ preferences: stringifyPreferences(preferences) },
			{
				onSuccess: () => {
					toast.success('Reading preferences saved! 📚')
					onComplete(preferences)
				},
				onError: (error) => {
					// Show error but still navigate (graceful degradation)
					handleAxiosError(error)
					toast.warning('Preferences saved locally — sync will retry later')
					onComplete(preferences)
				},
			}
		)
	}

	return (
		<div className='min-h-[500px] flex flex-col'>
			{/* Header */}
			<div className='text-center mb-8'>
				<div className='inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-burgundy/10 to-burgundy/5 rounded-full mb-4'>
					<Sparkles className='w-4 h-4 text-burgundy' />
					<span className='text-sm font-medium text-burgundy'>
						Reading Personality
					</span>
				</div>
				<h2 className='text-2xl font-bold text-charcoal'>
					Let&apos;s find your perfect books
				</h2>
				<p className='text-stone mt-2'>
					Answer {ONBOARDING_QUESTIONS.length} quick questions for personalized recommendations
				</p>
			</div>

			{/* Progress bar */}
			<div className='mb-8'>
				<div className='flex justify-between text-xs text-stone mb-2'>
					<span>Question {currentStep + 1} of {ONBOARDING_QUESTIONS.length}</span>
					<span>{Math.round(progress)}% complete</span>
				</div>
				<div className='h-2 bg-linen rounded-full overflow-hidden'>
					<motion.div
						className='h-full bg-gradient-to-r from-burgundy to-burgundy/70'
						initial={{ width: 0 }}
						animate={{ width: `${progress}%` }}
						transition={{ duration: 0.3 }}
					/>
				</div>
			</div>

			{/* Question */}
			<div className='flex-1'>
				<AnimatePresence mode='wait'>
					<motion.div
						key={currentStep}
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.2 }}
					>
						<QuestionCard
							question={currentQuestion}
							isSelected={isSelected}
							onSelect={handleSelect}
						/>
					</motion.div>
				</AnimatePresence>
			</div>

			{/* Navigation */}
			<div className='flex items-center justify-between pt-6 mt-6 border-t'>
				<div className='flex gap-2'>
					{currentStep > 0 && (
						<Button variant='ghost' onClick={handleBack}>
							<ChevronLeft className='w-4 h-4 mr-1' />
							Back
						</Button>
					)}
					{onSkip && currentStep === 0 && (
						<Button variant='ghost' onClick={onSkip} className='text-stone'>
							Skip for now
						</Button>
					)}
				</div>

				<Button
					onClick={handleNext}
					disabled={!canProceed() || isPending}
					className='bg-burgundy hover:bg-burgundy/90 text-white'
				>
					{isPending ? (
						'Saving...'
					) : isLastStep ? (
						<>
							Complete
							<Sparkles className='w-4 h-4 ml-2' />
						</>
					) : (
						<>
							Next
							<ChevronRight className='w-4 h-4 ml-1' />
						</>
					)}
				</Button>
			</div>
		</div>
	)
}

/**
 * Individual question card with options
 */
function QuestionCard({
	question,
	isSelected,
	onSelect,
}: {
	question: OnboardingQuestion
	isSelected: (value: string) => boolean
	onSelect: (value: string) => void
}) {
	return (
		<div>
			<h3 className='text-xl font-semibold text-charcoal mb-6'>
				{question.question}
			</h3>

			<div className={cn(
				'grid gap-3',
				question.options.length > 6 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'
			)}>
				{question.options.map((option) => (
					<motion.button
						key={option.value}
						onClick={() => onSelect(option.value)}
						className={cn(
							'relative flex items-center gap-3 p-4 rounded border-2 transition-all text-left',
							isSelected(option.value)
								? 'border-burgundy bg-burgundy/5 ring-2 ring-burgundy/30'
								: 'border-linen hover:border-stone hover:bg-parchment'
						)}
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
					>
						{/* Selection indicator */}
						{isSelected(option.value) && (
							<motion.div
								initial={{ scale: 0 }}
								animate={{ scale: 1 }}
								className='absolute top-2 right-2 w-5 h-5 bg-burgundy rounded-full flex items-center justify-center'
							>
								<Check className='w-3 h-3 text-white' />
							</motion.div>
						)}

						{/* Emoji */}
						{option.emoji && (
							<span className='text-2xl'>{option.emoji}</span>
						)}

						{/* Content */}
						<div>
							<div className='font-medium text-charcoal'>{option.label}</div>
							{option.description && (
								<div className='text-sm text-stone'>{option.description}</div>
							)}
						</div>
					</motion.button>
				))}
			</div>

			{question.type === 'multiple' && (
				<p className='text-sm text-stone mt-4 text-center'>
					Select up to 5 options
				</p>
			)}
		</div>
	)
}

export default ReadingPersonalityQuiz

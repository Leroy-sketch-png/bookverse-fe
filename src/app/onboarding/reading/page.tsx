'use client'

import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store'
import { useEffect } from 'react'
import routes from '@/configs/routes'
import Loading from '@/components/ui/loading'
import ReadingPersonalityQuiz from '@/components/onboarding/ReadingPersonalityQuiz'
import { UserPreferences } from '@/lib/@types/preferences.type'
import { toast } from 'react-toastify'

/**
 * Reading Preferences Onboarding Page
 * 
 * This is where users set their reading preferences via the quiz.
 * The quiz populates the "For You" personalization engine.
 * 
 * Entry points:
 * - ForYouRecommendations "Set Preferences" CTA
 * - Post-signup flow (optional)
 * - My Account settings (edit preferences)
 */
export default function ReadingPreferencesPage() {
	const router = useRouter()
	const { isLoggedIn, hasHydrated } = useAuthStore()

	// Redirect if not logged in
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [isLoggedIn, hasHydrated, router])

	const handleComplete = (preferences: UserPreferences) => {
		toast.success('Preferences saved! Your recommendations are now personalized.')
		router.push(routes.dashboard)
	}

	const handleSkip = () => {
		router.push(routes.dashboard)
	}

	if (!hasHydrated) {
		return <Loading />
	}

	return (
		<div className='min-h-screen bg-gradient-to-b from-background to-muted/30 py-12 px-4'>
			<div className='max-w-2xl mx-auto'>
				<ReadingPersonalityQuiz
					onComplete={handleComplete}
					onSkip={handleSkip}
				/>
			</div>
		</div>
	)
}

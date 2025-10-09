'use client'

interface WelcomeSectionProps {
	user: { fullName: string }
}

const WelcomeSection = ({ user }: WelcomeSectionProps) => {
	return (
		<div>
			<h2 className='text-lg font-semibold'>
				Good morning, {user.fullName} 👋
			</h2>
		</div>
	)
}

export default WelcomeSection

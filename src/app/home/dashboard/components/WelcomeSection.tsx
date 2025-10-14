'use client'

interface WelcomeSectionProps {
	user: { fullName: string }
}

const WelcomeSection = ({ user }: WelcomeSectionProps) => {
	return (
		<div>
			<h2 className='text-lg font-semibold'>
				<span className='text-sm'>Welcome back</span>,{'  '}
				{user.fullName || 'John Doe'} 👋
			</h2>
		</div>
	)
}

export default WelcomeSection

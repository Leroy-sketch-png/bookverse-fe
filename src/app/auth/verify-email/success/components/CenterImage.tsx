import lottieAnimations from '@/assets/lottie-animations'
import LottieAnimation from '@/components/LottieAnimation'
import React from 'react'

const CenterImage = () => {
	const sizeOfIllustrator = (width: number) => {
		if (width <= 1280) {
			return 250
		}
		return 300
	}

	return (
		<LottieAnimation
			lottie={lottieAnimations.emailVerifiedSuccess}
			sizeOfIllustrator={sizeOfIllustrator}
		/>
	)
}

export default CenterImage

'use client'
import lottieAnimations from '@/assets/lottie-animations'
import LottieAnimation from '@/components/LottieAnimation'
import React from 'react'

const LottieLanding = () => {
	const sizeOfIllustrator = (width: number) => {
		if (width <= 1280) {
			return 400
		} else {
			return 500
		}
	}

	return (
		<LottieAnimation
			lottie={lottieAnimations.landing}
			sizeOfIllustrator={sizeOfIllustrator}
		/>
	)
}

export default LottieLanding

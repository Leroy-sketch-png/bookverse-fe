'use client'
import lottieAnimations from '@/assets/lottie-animations'
import LottieAnimation from '@/components/LottieAnimation'

function RightImage() {
	const sizeOfIllustrator = (width: number) => {
		if (width <= 1280) {
			return 500
		}
		return 700
	}

	return (
		<LottieAnimation
			lottie={lottieAnimations.setupProfile}
			sizeOfIllustrator={sizeOfIllustrator}
		/>
	)
}

export default RightImage

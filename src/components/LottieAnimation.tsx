'use client'
import { useDeviceSize } from '@/hooks'
import Lottie from 'lottie-react'

function LottieAnimation({
	lottie,
	sizeOfIllustrator,
}: {
	lottie: any
	sizeOfIllustrator: (ag0: number, ag1: number) => number
}) {
	const [deviceWidth, deviceHeight] = useDeviceSize()
	const size = sizeOfIllustrator(deviceWidth, deviceHeight)

	return (
		<Lottie
			animationData={lottie}
			loop
			autoplay
			style={{ width: size, height: size }}
		/>
	)
}

export default LottieAnimation

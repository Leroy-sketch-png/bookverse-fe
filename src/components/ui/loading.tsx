import lottieAnimations from '@/assets/lottie-animations'
import LottieAnimation from '@/components/LottieAnimation'

const Loading = () => {
	const sizeOfIllustrator = (width: number) => {
		if (width <= 1280) {
			return 250
		}
		return 300
	}

	return (
		<div className='flex flex-col items-center justify-center h-screen'>
			<LottieAnimation
				lottie={lottieAnimations.loading}
				sizeOfIllustrator={sizeOfIllustrator}
			/>

			<div className='flex flex-col items-center justify-center text-center select-none'>
				<h1 className='text-2xl font-bold'>Loading...</h1>
				<p className='md:text-sm text-xs text-gray-500'>
					Please wait while we prepare your content.
				</p>
			</div>
		</div>
	)
}

export default Loading

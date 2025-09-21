'use client'
import lottieAnimations from '@/assets/lottie-animations'
import Logo from '@/components/Logo'
import LottieAnimation from '@/components/LottieAnimation'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function NotFoundPage() {
	const sizeOfIllustrator404 = (width: number) => {
		if (width <= 640) {
			return 250
		} else if (width <= 768) {
			return 350
		}
		return 600
	}
	const router = useRouter()

	return (
		<div className='relative min-h-screen flex flex-col p-6'>
			<Logo className='w-fit md:px-5 px-2' />

			<div
				className='flex-1 grid grid-cols-1 md:grid-cols-2 items-center md:gap-10 gap-2 container mx-auto
            md:px-24'
			>
				<div
					className='flex flex-col justify-center items-center md:items-start 
                text-center md:text-left w-full order-2 md:order-1'
				>
					<p className='font-bold lg:text-[4rem] text-[2rem] leading-tight text-center'>
						Whoops!
					</p>
					<p className='font-bold lg:text-3xl text-xl mt-2'>
						Page not found 😓
					</p>
					<p className='text-sm text-gray-600 mt-4 md:max-w-md'>
						The page you&apos;re looking for doesn&apos;t exist, it may have
						been deleted or moved to another URL.
					</p>
					<Button
						onClick={() => router.back()}
						className='w-fit rounded-full mt-8 group self-center md:self-start cursor-pointer'
					>
						<ArrowLeft
							className='h-4 mr-2 ml-2 transition-all 
                        group-hover:ml-0 group-hover:mr-4 ease-out'
						/>
						Go Back
					</Button>
				</div>

				<div className='flex justify-center select-none order-1 md:order-2'>
					<LottieAnimation
						lottie={lottieAnimations.notFound}
						sizeOfIllustrator={sizeOfIllustrator404}
					/>
				</div>
			</div>
		</div>
	)
}

'use client'
import lottieAnimations from '@/assets/lottie-animations'
import Logo from '@/components/Logo'
import LottieAnimation from '@/components/LottieAnimation'
import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import { ArrowLeft, Home } from 'lucide-react'
import Link from 'next/link'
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

	// Safe back navigation with fallback
	const handleGoBack = () => {
		if (typeof window !== 'undefined' && window.history.length > 2) {
			router.back()
		} else {
			router.push(routes.dashboard)
		}
	}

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
						Page Not Found
					</p>
					<p className='font-bold lg:text-3xl text-xl mt-2'>
						This chapter seems to be missing
					</p>
					<p className='text-sm text-walnut mt-4 md:max-w-md'>
						The page you&apos;re looking for doesn&apos;t exist. It may have
						been removed or the link might be incorrect.
					</p>
					<div className='flex items-center gap-3 mt-8'>
						<Button
							onClick={handleGoBack}
							variant='outline'
							className='rounded-full group cursor-pointer'
						>
							<ArrowLeft
								className='h-4 mr-2 transition-all 
                        group-hover:mr-3 ease-out'
							/>
							Go Back
						</Button>
						<Button asChild className='rounded-full'>
							<Link href={routes.dashboard}>
								<Home className='h-4 mr-2' />
								Go Home
							</Link>
						</Button>
					</div>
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

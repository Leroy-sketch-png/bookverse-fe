'use client'

import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import { useGetMe } from '@/hooks'
import { useGetTrendingBooks, useGetAIPicks } from '@/hooks/use-get-books'
import { useAuthStore, useUserStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const HomePage = () => {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { setUser, user } = useUserStore()
	const { data, isLoading, error } = useGetMe(isLoggedIn === true)

	const { data: trendingData, isLoading: trendingLoading } =
		useGetTrendingBooks()
	const { data: aiPicksData, isLoading: aiPicksLoading } = useGetAIPicks()

	useEffect(() => {
		if (data) setUser(data.result)
	}, [data, setUser])

	useEffect(() => {
		if (error) {
			const axiosError = error as any
			if (axiosError?.response?.data?.message === 'Profile not found') {
				router.push(routes.setupProfile)
			}
		}
	}, [error, router])

	useEffect(() => {
		if (!isLoggedIn && hasHydrated) {
			router.push(routes.logIn)
		}
	}, [isLoggedIn, router, hasHydrated])

	if (!hasHydrated || isLoading || !user) return <Loading />

	return (
		<div className='p-4 space-y-6'>
			<h2 className='text-lg font-medium'>Good morning, {user.fullName}!</h2>

			<div className='flex items-center justify-between bg-blue-100 rounded-xl p-4'>
				<div>
					<p className='font-semibold'>Special Offer</p>
					<p className='text-sm text-gray-600'>Discount 25%</p>
					<button className='mt-2 bg-blue-500 text-white px-4 py-1 rounded-lg text-sm'>
						Order Now
					</button>
				</div>
				<img alt='Book Cover' className='w-24 h-32 object-cover rounded-md' />
			</div>

			<div className='flex gap-2 overflow-x-auto pb-2'>
				{['All', 'Fiction', 'Non-fiction', 'Textbook'].map(c => (
					<button
						key={c}
						className='px-4 py-1 rounded-full border text-sm bg-blue-50 text-blue-600'
					>
						{c}
					</button>
				))}
			</div>

			<section>
				<h3 className='font-semibold flex items-center gap-1 mb-2'>
					🔥 Trending in Vietnam
				</h3>
				{trendingLoading ? (
					<div className='flex justify-center py-4'>
						<Loading />
					</div>
				) : (
					<div className='grid grid-cols-2 sm:grid-cols-3 gap-4'>
						{trendingData?.result.data.slice(0, 3).map(book => (
							<div key={book.id} className='space-y-1'>
								<img
									alt={book.title}
									src={book.coverImage || '/default-book-cover.jpg'}
									className='rounded-lg w-full h-40 object-cover'
								/>
								<p className='text-sm font-medium truncate'>{book.title}</p>
								<p className='text-red-500 text-sm font-semibold'>
									${book.price}
								</p>
							</div>
						))}
					</div>
				)}
			</section>

			<section>
				<h3 className='font-semibold flex items-center gap-1 mb-2'>
					🤖 AI Picks for You
				</h3>
				{aiPicksLoading ? (
					<div className='flex justify-center py-4'>
						<Loading />
					</div>
				) : (
					<div className='grid grid-cols-2 sm:grid-cols-3 gap-4'>
						{aiPicksData?.result.data.slice(0, 3).map(book => (
							<div key={book.id} className='space-y-1'>
								<img
									alt={book.title}
									src={book.coverImage || '/default-book-cover.jpg'}
									className='rounded-lg w-full h-40 object-cover'
								/>
								<p className='text-sm font-medium truncate'>{book.title}</p>
								<p className='text-red-500 text-sm font-semibold'>
									${book.price}
								</p>
							</div>
						))}
					</div>
				)}
			</section>

			<section>
				<div className='flex justify-between items-center mb-2'>
					<h3 className='font-semibold flex items-center gap-1'>
						✍️ Featured Authors
					</h3>
					<button className='text-sm text-blue-500'>See all</button>
				</div>
				<div className='flex gap-4 overflow-x-auto'>
					{[1, 2, 3].map(i => (
						<div key={i} className='flex flex-col items-center min-w-[80px]'>
							<img
								alt='Author'
								className='w-16 h-16 rounded-full object-cover'
							/>
							<p className='text-sm font-medium mt-2'>John Freeman</p>
							<p className='text-xs text-gray-500'>Writer</p>
						</div>
					))}
				</div>
			</section>
		</div>
	)
}

export default HomePage

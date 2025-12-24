import AuthorsList from '@/app/home/dashboard/components/AuthorsList'
import React from 'react'

const FeaturedAuthors = () => {
	return (
		<div className='relative flex flex-col md:mt-5 mt-16'>
			<div className='flex md:items-end md:justify-between gap-4 md:flex-row flex-col mb-3'>
				<div className='flex flex-col'>
					<h2 className='text-xl font-bold text-slate-800'>Featured Authors</h2>
					<p className='text-sm text-slate-600'>
						Discover inspiring authors and follow them for their newest
						releases.
					</p>
				</div>

				<button
					className='text-sm font-medium text-indigo-600 
	hover:text-indigo-700 cursor-pointer transition-colors 
	hover:bg-indigo-50 px-3 py-1.5 rounded-md w-fit'
				>
					See all →
				</button>
			</div>

			<AuthorsList />
		</div>
	)
}

export default FeaturedAuthors

'use client'

import Image from 'next/image'

const dummyAuthors = [
	{ id: 1, name: 'John Freeman', role: 'Writer', avatar: '/images/logo.png' },
	{ id: 2, name: 'Sarah Lee', role: 'Novelist', avatar: '/images/logo.png' },
	{ id: 3, name: 'Emma Brown', role: 'Poet', avatar: '/images/logo.png' },
]

const AuthorsSection = () => (
	<section>
		<div className='flex justify-between items-center mb-2'>
			<h3 className='font-semibold flex items-center gap-1'>
				✍️ Featured Authors
			</h3>
			<button className='text-sm text-blue-500 hover:underline'>See all</button>
		</div>
		<div className='flex gap-4 overflow-x-auto pb-2'>
			{dummyAuthors.map(author => (
				<div
					key={author.id}
					className='flex flex-col items-center min-w-[80px] text-center'
				>
					<Image
						src={author.avatar}
						alt={author.name}
						width={64}
						height={64}
						className='w-16 h-16 rounded-full object-cover shadow-sm'
					/>
					<p className='text-sm font-medium mt-2'>{author.name}</p>
					<p className='text-xs text-gray-500'>{author.role}</p>
				</div>
			))}
		</div>
	</section>
)

export default AuthorsSection

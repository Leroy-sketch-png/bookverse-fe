'use client'

const categories = ['All', 'Fiction', 'Non-fiction', 'Textbook']

const CategoryTabs = () => (
	<div className='flex gap-2 overflow-x-auto pb-2'>
		{categories.map(c => (
			<button
				key={c}
				className='px-4 py-1 rounded-full border text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 whitespace-nowrap'
			>
				{c}
			</button>
		))}
	</div>
)

export default CategoryTabs

import { NewReleaseBook } from '@/app/home/dashboard/discover/data/new-releases'
import Image from 'next/image'
import Link from 'next/link'

interface Props {
	book: NewReleaseBook
}

const NewReleaseCard = ({ book }: Props) => {
	return (
		<Link href={`/books/${book.id}`}>
			<div className='group bg-white rounded-2xl border shadow-sm hover:shadow-lg transition'>
				<div className='relative h-56 bg-slate-100 rounded-t-2xl overflow-hidden'>
					<Image
						src={book.image}
						alt={book.title}
						fill
						className='group-hover:scale-105 transition-transform duration-300'
					/>

					<span className='absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded-full'>
						NEW
					</span>
				</div>

				<div className='p-4'>
					<h3
						className='
							font-semibold line-clamp-2
							text-slate-800
							transition-all duration-300
							group-hover:text-transparent
							group-hover:bg-gradient-to-r
							group-hover:from-indigo-500
							group-hover:to-purple-500
							group-hover:bg-clip-text ease-in-out
						'
					>
						{book.title}
					</h3>

					<p className='text-sm text-slate-500'>{book.author}</p>
					<p className='text-xs text-slate-400 mt-1'>
						Released {book.releaseDate}
					</p>
				</div>
			</div>
		</Link>
	)
}

export default NewReleaseCard

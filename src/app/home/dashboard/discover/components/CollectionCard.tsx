import Image from 'next/image'
import Link from 'next/link'

type Props = {
	id: string
	title: string
	description: string
	books: string[]
}

const CollectionCard = ({ id, title, description, books }: Props) => {
	return (
		<Link
			href={`/collections/${id}`}
			className='group relative flex flex-col gap-4 rounded-2xl border bg-card p-4 transition hover:shadow-md'
		>
			<div className='flex gap-3'>
				{books.slice(0, 3).map((cover, idx) => (
					<div
						key={idx}
						className='relative h-30 w-22 overflow-hidden rounded-lg'
					>
						<Image
							src={cover}
							alt={title}
							fill
							sizes='88px'
							className='transition group-hover:scale-105'
						/>
					</div>
				))}
			</div>

			<div>
				<h3 className='text-base font-semibold'>{title}</h3>
				<p className='mt-1 text-sm text-muted-foreground'>{description}</p>
			</div>
		</Link>
	)
}

export default CollectionCard

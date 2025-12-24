'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import clsx from 'clsx'

type Props = {
	page: number
	totalPages: number
	onChange: (page: number) => void
}

function getVisiblePages(page: number, total: number) {
	if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

	const pages = new Set<number>([1, total, page])

	if (page - 1 > 1) pages.add(page - 1)
	if (page + 1 < total) pages.add(page + 1)

	return Array.from(pages).sort((a, b) => a - b)
}

export default function Pagination({ page, totalPages, onChange }: Props) {
	const pages = getVisiblePages(page, totalPages)

	return (
		<div className='mt-6 flex justify-center'>
			<div
				className='flex items-center gap-1 rounded-full
				bg-white/90 backdrop-blur-md
				border border-slate-200 shadow-sm
				px-2 py-1'
			>
				{/* Prev */}
				<Button
					variant='ghost'
					size='icon'
					disabled={page === 1}
					onClick={() => onChange(page - 1)}
					className='rounded-full'
				>
					<ChevronLeft className='w-4 h-4' />
				</Button>

				{/* Pages */}
				{pages.map((p, i) => {
					const prev = pages[i - 1]

					return (
						<div key={p} className='flex items-center'>
							{prev && p - prev > 1 && (
								<span className='px-1 text-sm text-gray-400'>…</span>
							)}

							<Button
								size='sm'
								onClick={() => onChange(p)}
								className={clsx(
									'min-w-[36px] rounded-full transition',
									p === page
										? 'bg-cyan-600 text-white shadow hover:bg-cyan-600'
										: 'bg-transparent text-gray-600 hover:bg-gray-100',
								)}
							>
								{p}
							</Button>
						</div>
					)
				})}

				{/* Next */}
				<Button
					variant='ghost'
					size='icon'
					disabled={page === totalPages}
					onClick={() => onChange(page + 1)}
					className='rounded-full'
				>
					<ChevronRight className='w-4 h-4' />
				</Button>
			</div>
		</div>
	)
}

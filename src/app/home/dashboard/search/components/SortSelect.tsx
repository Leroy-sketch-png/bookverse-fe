'use client'

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

type Props = {
	value: string
	options: string[]
	onChange: (v: string) => void
}

export default function SortSelect({ value, options, onChange }: Props) {
	return (
		<div className='flex items-center gap-2'>
			<span className='text-sm text-gray-600 whitespace-nowrap'>Sort by:</span>

			<Select value={value} onValueChange={onChange}>
				<SelectTrigger
					className='
                    space-x-4
            bg-white/90 backdrop-blur-md
            border-gray-200
            rounded-xl
            text-sm font-medium
            shadow-sm
            hover:border-gray-300
            focus:ring-2 focus:ring-cyan-400
          '
				>
					<SelectValue />
				</SelectTrigger>

				<SelectContent
					className='
            rounded-xl
            border-gray-200
            shadow-lg
          '
				>
					{options.map(opt => (
						<SelectItem
							key={opt}
							value={opt}
							className='text-sm cursor-pointer'
						>
							{opt}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	)
}

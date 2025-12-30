'use client'

import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import React, { useState } from 'react'

interface SearchBarProps {
	searchText: string
	setSearchText: (searchText: string) => void
}

const SearchBar: React.FC<SearchBarProps> = ({ searchText, setSearchText }) => {
	const [open, setOpen] = useState(false)

	return (
		<div className='relative w-120 max-w-full'>
			<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400' />

			<Input
				placeholder='Search books...'
				onFocus={() => setOpen(true)}
				onBlur={() => setOpen(false)}
				value={searchText}
				onChange={e => setSearchText(e.target.value)}
				className='
          pl-9 pr-4 h-10
          rounded-full
          border border-slate-200
          bg-white
          text-sm
          placeholder:text-slate-400
          focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500
          transition
        '
			/>

			{open && (
				<div
					className='
            absolute top-full mt-2 w-full
            rounded-xl border border-slate-200
            bg-white shadow-lg
            z-50
          '
					onMouseDown={e => e.preventDefault()}
				>
					<ul className='py-2 text-sm'>
						<li className='px-4 py-2 hover:bg-slate-100 cursor-pointer'>
							Harry Potter
						</li>
						<li className='px-4 py-2 hover:bg-slate-100 cursor-pointer'>
							Clean Code
						</li>
						<li className='px-4 py-2 hover:bg-slate-100 cursor-pointer'>
							Design Patterns
						</li>
					</ul>
				</div>
			)}
		</div>
	)
}

export default SearchBar

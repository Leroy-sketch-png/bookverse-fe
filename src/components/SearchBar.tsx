import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import React from 'react'

const SearchBar = () => {
	return (
		<div className='relative w-72 max-w-full'>
			<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400' />

			<Input
				placeholder='Search books...'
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
		</div>
	)
}

export default SearchBar

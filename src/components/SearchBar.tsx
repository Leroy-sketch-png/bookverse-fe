import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import React from 'react'

const SearchBar = () => {
	return (
		<div className='relative w-65 max-w-full'>
			<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground' />
			<Input
				className='
					pl-10 pr-4 py-2 
					rounded-2xl 
					border
					transition-all
				'
				placeholder='Search...'
			/>
		</div>
	)
}

export default SearchBar

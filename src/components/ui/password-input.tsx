'use client'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Eye, EyeOff } from 'lucide-react'

export function PasswordInput(props: React.ComponentProps<'input'>) {
	const [show, setShow] = useState(false)

	return (
		<div className='relative'>
			<Input
				type={show ? 'text' : 'password'}
				placeholder='********'
				{...props}
			/>
			<button
				type='button'
				onClick={() => setShow(!show)}
				className='absolute inset-y-0 right-0 flex items-center pr-3 
                text-walnut hover:text-charcoal cursor-pointer'
				aria-label={show ? 'Hide password' : 'Show password'}
			>
				{show ? <EyeOff size={18} /> : <Eye size={18} />}
			</button>
		</div>
	)
}

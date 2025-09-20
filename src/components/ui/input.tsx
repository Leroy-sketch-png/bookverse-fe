import * as React from 'react'
import { cn } from '@/lib/utils'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

const Input = React.forwardRef<HTMLInputElement, InputProps>(
	({ className, type, ...props }, ref) => {
		return (
			<input
				ref={ref}
				type={type}
				className={cn(
					'flex h-12 w-full items-center rounded-lg border border-slate-200 bg-slate-50 px-6 py-2.5 text-sm placeholder:text-slate-400 outline-none file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:cursor-not-allowed disabled:opacity-50',
					className,
				)}
				{...props}
			/>
		)
	},
)

Input.displayName = 'Input'

export { Input }

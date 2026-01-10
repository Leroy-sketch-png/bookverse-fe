'use client'

import { useState } from 'react'
import { useCreateDispute } from '@/hooks/use-moderation'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { AlertTriangle, Loader2, ShieldAlert } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

const DISPUTE_REASONS = [
	{ value: 'Item not received', label: 'Item not received' },
	{ value: 'Item not as described', label: 'Item not as described' },
	{ value: 'Item damaged', label: 'Item arrived damaged' },
	{ value: 'Wrong item received', label: 'Wrong item received' },
	{ value: 'Missing items', label: 'Missing items from order' },
	{ value: 'Quality issues', label: 'Quality issues' },
	{ value: 'Other', label: 'Other issue' },
]

interface FileDisputeModalProps {
	isOpen: boolean
	onClose: () => void
	orderId: number
	orderNumber: string
	orderTotal: number
	onSuccess?: () => void
}

export default function FileDisputeModal({
	isOpen,
	onClose,
	orderId,
	orderNumber,
	orderTotal,
	onSuccess,
}: FileDisputeModalProps) {
	const [reason, setReason] = useState('')
	const [description, setDescription] = useState('')
	const createDispute = useCreateDispute()

	const handleSubmit = () => {
		if (!reason || !description.trim()) return

		createDispute.mutate(
			{
				orderId,
				reason,
				description: description.trim(),
				disputedAmount: orderTotal,
			},
			{
				onSuccess: () => {
					handleClose()
					onSuccess?.()
				},
			}
		)
	}

	const handleClose = () => {
		setReason('')
		setDescription('')
		onClose()
	}

	const isValid = reason && description.trim().length >= 20

	return (
		<Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
			<DialogContent className='sm:max-w-lg'>
				<DialogHeader>
					<DialogTitle className='flex items-center gap-2'>
						<ShieldAlert className='w-5 h-5 text-amber-500' />
						File a Dispute
					</DialogTitle>
					<DialogDescription>
						Report an issue with your order #{orderNumber}
					</DialogDescription>
				</DialogHeader>

				<div className='space-y-4 py-4'>
					{/* Warning */}
					<div className='flex items-start gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg'>
						<AlertTriangle className='w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5' />
						<div className='text-sm text-amber-800'>
							<p className='font-medium'>Before filing a dispute</p>
							<p className='mt-1'>
								Please try contacting the seller first to resolve the issue. 
								Disputes should be a last resort when direct communication fails.
							</p>
						</div>
					</div>

					{/* Order Info */}
					<div className='p-3 bg-slate-50 rounded-lg'>
						<div className='flex justify-between text-sm'>
							<span className='text-slate-600'>Order</span>
							<span className='font-medium'>#{orderNumber}</span>
						</div>
						<div className='flex justify-between text-sm mt-1'>
							<span className='text-slate-600'>Disputed Amount</span>
							<span className='font-medium'>{formatCurrency(orderTotal)}</span>
						</div>
					</div>

					{/* Reason Selection */}
					<div className='space-y-2'>
						<Label htmlFor='dispute-reason'>Reason for dispute</Label>
						<Select value={reason} onValueChange={setReason}>
							<SelectTrigger id='dispute-reason'>
								<SelectValue placeholder='Select a reason' />
							</SelectTrigger>
							<SelectContent>
								{DISPUTE_REASONS.map((r) => (
									<SelectItem key={r.value} value={r.value}>
										{r.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					{/* Description */}
					<div className='space-y-2'>
						<Label htmlFor='dispute-description'>
							Describe the issue in detail
						</Label>
						<Textarea
							id='dispute-description'
							placeholder='Please provide as much detail as possible about the issue you experienced...'
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							rows={4}
							className='resize-none'
						/>
						<p className='text-xs text-muted-foreground'>
							{description.length < 20 
								? `At least ${20 - description.length} more characters required`
								: 'Good! You can add more details if needed.'}
						</p>
					</div>
				</div>

				<DialogFooter className='gap-2 sm:gap-0'>
					<Button
						variant='outline'
						onClick={handleClose}
						disabled={createDispute.isPending}
					>
						Cancel
					</Button>
					<Button
						onClick={handleSubmit}
						disabled={!isValid || createDispute.isPending}
						className='bg-amber-600 hover:bg-amber-700'
					>
						{createDispute.isPending ? (
							<>
								<Loader2 className='w-4 h-4 mr-2 animate-spin' />
								Filing Dispute...
							</>
						) : (
							<>
								<ShieldAlert className='w-4 h-4 mr-2' />
								File Dispute
							</>
						)}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}

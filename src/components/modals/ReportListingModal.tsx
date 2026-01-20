'use client'

import { useState } from 'react'
import { AlertTriangle, Flag, Loader2 } from 'lucide-react'
import { useSubmitReport } from '@/hooks/use-report'
import { REPORT_TYPE_OPTIONS, type ReportType } from '@/lib/@types/report.type'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'

interface ReportListingModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	listingId: number
	listingTitle: string
}

export function ReportListingModal({
	open,
	onOpenChange,
	listingId,
	listingTitle,
}: ReportListingModalProps) {
	const [reportType, setReportType] = useState<ReportType | ''>('')
	const [description, setDescription] = useState('')
	const [submitted, setSubmitted] = useState(false)

	const submitReport = useSubmitReport()

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		
		if (!reportType || !description.trim()) {
			return
		}

		submitReport.mutate(
			{
				entityType: 'listing',
				entityId: listingId,
				reportType: reportType,
				description: description.trim(),
			},
			{
				onSuccess: () => {
					setSubmitted(true)
				},
			}
		)
	}

	const handleClose = () => {
		// Reset state on close
		setReportType('')
		setDescription('')
		setSubmitted(false)
		onOpenChange(false)
	}

	return (
		<Dialog open={open} onOpenChange={handleClose}>
			<DialogContent className='max-w-md'>
				{submitted ? (
					// Success state
					<div className='text-center py-6'>
						<div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-forest/10'>
							<Flag className='h-8 w-8 text-forest' />
						</div>
						<DialogTitle className='text-xl font-bold mb-2'>
							Report Submitted
						</DialogTitle>
						<DialogDescription className='text-walnut mb-6'>
							Thank you for helping keep Bookverse safe. Our moderation team will review
							your report within 24-48 hours.
						</DialogDescription>
						<button
							onClick={handleClose}
							className='px-6 py-2 bg-charcoal text-white rounded-lg font-semibold hover:bg-walnut transition-colors'
						>
							Close
						</button>
					</div>
				) : (
					// Form state
					<>
						<DialogHeader>
							<div className='flex items-center gap-2 text-amber-600 mb-2'>
								<AlertTriangle className='h-5 w-5' />
								<span className='text-sm font-medium'>Report Listing</span>
							</div>
							<DialogTitle className='text-lg'>
								Report this listing
							</DialogTitle>
							<DialogDescription>
								<span className='font-medium text-walnut'>{listingTitle}</span>
							</DialogDescription>
						</DialogHeader>

						<form onSubmit={handleSubmit} className='space-y-4 mt-4'>
							{/* Report Type Selection */}
							<div>
								<label className='block text-sm font-medium text-walnut mb-2'>
									What&apos;s the issue? <span className='text-error'>*</span>
								</label>
								<div className='space-y-2 max-h-48 overflow-y-auto'>
									{REPORT_TYPE_OPTIONS.map((option) => (
										<label
											key={option.value}
											className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
												reportType === option.value
												? 'border-burgundy bg-burgundy/10'
												: 'border-stone hover:border-walnut'
											}`}
										>
											<input
												type='radio'
												name='reportType'
												value={option.value}
												checked={reportType === option.value}
												onChange={(e) => setReportType(e.target.value as ReportType)}
												className='mt-1'
											/>
											<div>
												<div className='font-medium text-charcoal'>{option.label}</div>
												<div className='text-sm text-stone'>{option.description}</div>
											</div>
										</label>
									))}
								</div>
							</div>

							{/* Description */}
							<div>
								<label className='block text-sm font-medium text-walnut mb-2'>
									Additional details <span className='text-error'>*</span>
								</label>
								<textarea
									value={description}
									onChange={(e) => setDescription(e.target.value)}
									placeholder='Please describe the issue in detail. The more information you provide, the faster we can review your report.'
									rows={4}
									minLength={10}
									maxLength={2000}
									required
									className='w-full px-3 py-2 border border-stone rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-burgundy focus:border-transparent'
								/>
								<div className='text-xs text-stone mt-1 text-right'>
									{description.length}/2000
								</div>
							</div>

							{/* Actions */}
							<div className='flex gap-3 pt-2'>
								<button
									type='button'
									onClick={handleClose}
									disabled={submitReport.isPending}
									className='flex-1 px-4 py-2 border border-stone text-walnut rounded-lg font-medium hover:bg-parchment transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
								>
									Cancel
								</button>
								<button
									type='submit'
									disabled={!reportType || description.length < 10 || submitReport.isPending}
									className='flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
								>
									{submitReport.isPending ? (
										<>
											<Loader2 className='h-4 w-4 animate-spin' />
											Submitting...
										</>
									) : (
										<>
											<Flag className='h-4 w-4' />
											Submit Report
										</>
									)}
								</button>
							</div>

							<p className='text-xs text-stone text-center'>
								False reports may result in account restrictions.
							</p>
						</form>
					</>
				)}
			</DialogContent>
		</Dialog>
	)
}

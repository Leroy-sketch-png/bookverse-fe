'use client'

import { useState } from 'react'
import {
	useProApplications,
	useApproveProApplication,
	useRejectProApplication,
} from '@/hooks/use-admin'
import { ProApplicationDetail, ProApplicationsParams } from '@/lib/@types'
import { ApplicationStatus } from '@/lib/enums'
import {
	CheckCircle,
	XCircle,
	Clock,
	FileText,
	Building,
	Phone,
	Mail,
	Calendar,
	Loader2,
	AlertTriangle,
	ChevronDown,
	ChevronUp,
	ExternalLink,
	Download,
	FileImage,
} from 'lucide-react'
import Image from 'next/image'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'

export default function ProApplicationsTab() {
	const [params, setParams] = useState<ProApplicationsParams>({
		status: 'PENDING',
		page: 1,
		limit: 10,
	})

	const { data, isLoading, error } = useProApplications(params)
	const [expandedId, setExpandedId] = useState<number | null>(null)
	const [rejectingId, setRejectingId] = useState<number | null>(null)
	const [rejectReason, setRejectReason] = useState('')
	const [previewDoc, setPreviewDoc] = useState<{ url: string; index: number } | null>(null)

	const approveMutation = useApproveProApplication()
	const rejectMutation = useRejectProApplication()

	const handleStatusFilter = (status: ApplicationStatus | 'all') => {
		setParams(prev => ({ ...prev, status, page: 1 }))
	}

	const handleApprove = (id: number) => {
		approveMutation.mutate({ applicationId: id })
	}

	const handleReject = (id: number) => {
		if (!rejectReason.trim()) return
		rejectMutation.mutate(
			{ applicationId: id, request: { notes: rejectReason } },
			{
				onSuccess: () => {
					setRejectingId(null)
					setRejectReason('')
				},
			},
		)
	}

	if (isLoading) {
		return (
			<div className='space-y-6'>
				{/* Filter skeleton */}
				<div className='flex flex-wrap gap-2'>
					{[1, 2, 3, 4].map((i) => (
						<Skeleton key={i} className='h-9 w-24 bg-slate-700 rounded-lg' />
					))}
				</div>
				{/* Application cards skeleton */}
				<div className='space-y-4'>
					{[1, 2, 3].map((i) => (
						<div key={i} className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
							<div className='flex items-start gap-4'>
								<Skeleton className='h-12 w-12 rounded-full bg-slate-700' />
								<div className='flex-1 space-y-3'>
									<Skeleton className='h-5 w-48 bg-slate-700' />
									<Skeleton className='h-4 w-64 bg-slate-700' />
									<div className='flex gap-4'>
										<Skeleton className='h-4 w-32 bg-slate-700' />
										<Skeleton className='h-4 w-32 bg-slate-700' />
									</div>
								</div>
								<Skeleton className='h-6 w-20 bg-slate-700 rounded-full' />
							</div>
						</div>
					))}
				</div>
			</div>
		)
	}

	if (error) {
		return (
			<div className='bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center'>
				<AlertTriangle className='w-8 h-8 text-red-400 mx-auto mb-3' />
				<p className='text-red-400'>Failed to load PRO applications</p>
			</div>
		)
	}

	const applications = data?.result?.data || []
	const meta = data?.result?.meta

	return (
		<div className='space-y-6'>
			{/* Filters */}
			<div className='flex flex-wrap gap-2'>
				{(['all', 'PENDING', 'APPROVED', 'REJECTED'] as const).map(status => (
					<button
						key={status}
						type='button'
						onClick={() => handleStatusFilter(status)}
						className={`
              px-4 py-2 rounded-lg text-sm font-medium transition-colors
              ${
								params.status === status
									? 'bg-sky-500 text-white'
									: 'bg-slate-800 text-slate-300 hover:bg-slate-700'
							}
            `}
						aria-pressed={params.status === status}
					>
						{status === 'all' ? 'All' : status}
					</button>
				))}
			</div>

			{/* Applications List */}
			{applications.length === 0 ? (
				<div className='flex flex-col items-center justify-center py-16 text-center bg-slate-800/30 rounded-xl border border-slate-700/50'>
					<div className='p-4 bg-slate-700/30 rounded-full mb-4'>
						<FileText className='w-10 h-10 text-slate-400' />
					</div>
					<h3 className='text-lg font-semibold text-white mb-2'>No Applications Found</h3>
					<p className='text-slate-400 max-w-md'>
						{params.status === 'PENDING'
							? 'There are no pending PRO seller applications. New applications will appear here.'
							: params.status === 'APPROVED'
							? 'No approved applications to display. Approved sellers appear here.'
							: params.status === 'REJECTED'
							? 'No rejected applications found.'
							: 'No applications match your current filter.'}
					</p>
				</div>
			) : (
				<div className='space-y-4'>
					{applications.map(app => (
						<ApplicationCard
							key={app.id}
							application={app}
							isExpanded={expandedId === app.id}
							onToggle={() =>
								setExpandedId(expandedId === app.id ? null : app.id)
							}
							onApprove={() => handleApprove(app.id)}
							isApproving={approveMutation.isPending}
							isRejecting={rejectingId === app.id}
							onStartReject={() => setRejectingId(app.id)}
							onCancelReject={() => {
								setRejectingId(null)
								setRejectReason('')
							}}
							rejectReason={rejectReason}
							onRejectReasonChange={setRejectReason}
							onConfirmReject={() => handleReject(app.id)}
							isSubmittingReject={rejectMutation.isPending}
							onPreviewDocument={(url, index) => setPreviewDoc({ url, index })}
						/>
					))}
				</div>
			)}

			{/* Pagination */}
			{meta && meta.totalPages > 1 && (
				<div className='flex justify-center gap-2'>
					<button
						type='button'
						onClick={() => setParams(p => ({ ...p, page: (p.page || 1) - 1 }))}
						disabled={!meta.hasPrev}
						className='px-4 py-2 rounded-lg bg-slate-800 text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700'
						aria-label='Go to previous page'
					>
						Previous
					</button>
					<span className='px-4 py-2 text-slate-400'>
						Page {meta.page} of {meta.totalPages}
					</span>
					<button
						type='button'
						onClick={() => setParams(p => ({ ...p, page: (p.page || 1) + 1 }))}
						disabled={!meta.hasNext}
						className='px-4 py-2 rounded-lg bg-slate-800 text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700'
						aria-label='Go to next page'
					>
						Next
					</button>
				</div>
			)}

			{/* Document Preview Dialog */}
			<Dialog open={!!previewDoc} onOpenChange={(open) => !open && setPreviewDoc(null)}>
				<DialogContent className='max-w-4xl max-h-[90vh] p-0 bg-slate-800 border-slate-700'>
					<DialogHeader className='px-6 py-4 border-b border-slate-700'>
						<DialogTitle className='flex items-center justify-between text-white'>
							<span>Document {previewDoc ? previewDoc.index + 1 : ''}</span>
							<div className='flex items-center gap-2'>
								<a
									href={previewDoc?.url}
									target='_blank'
									rel='noopener noreferrer'
									className='inline-flex items-center gap-2 px-3 py-1.5 text-sm bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-md transition-colors'
								>
									<ExternalLink className='w-4 h-4' />
									Open
								</a>
								<a
									href={previewDoc?.url}
									download
									className='inline-flex items-center gap-2 px-3 py-1.5 text-sm bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-md transition-colors'
								>
									<Download className='w-4 h-4' />
									Download
								</a>
							</div>
						</DialogTitle>
						<DialogDescription className='sr-only'>
							Preview of uploaded business document
						</DialogDescription>
					</DialogHeader>
					{previewDoc && (
						<div className='relative w-full h-[70vh] bg-slate-900'>
							{/\.(jpg|jpeg|png|gif|webp)$/i.test(previewDoc.url) ? (
								<Image
									src={previewDoc.url}
									alt={`Document ${previewDoc.index + 1}`}
									fill
									sizes='100vw'
									className='object-contain'
									unoptimized
								/>
							) : /\.pdf$/i.test(previewDoc.url) ? (
								<iframe
									src={previewDoc.url}
									className='w-full h-full border-0'
									title={`Document ${previewDoc.index + 1}`}
								/>
							) : (
								<div className='flex flex-col items-center justify-center h-full text-slate-500'>
									<FileText className='w-16 h-16 mb-4' />
									<p>Cannot preview this file type</p>
									<a
										href={previewDoc.url}
										target='_blank'
										rel='noopener noreferrer'
										className='mt-4 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600'
									>
										Open in New Tab
									</a>
								</div>
							)}
						</div>
					)}
				</DialogContent>
			</Dialog>
		</div>
	)
}

interface ApplicationCardProps {
	application: ProApplicationDetail
	isExpanded: boolean
	onToggle: () => void
	onApprove: () => void
	isApproving: boolean
	isRejecting: boolean
	onStartReject: () => void
	onCancelReject: () => void
	rejectReason: string
	onRejectReasonChange: (value: string) => void
	onConfirmReject: () => void
	isSubmittingReject: boolean
	onPreviewDocument: (url: string, index: number) => void
}

function ApplicationCard({
	application,
	isExpanded,
	onToggle,
	onApprove,
	isApproving,
	isRejecting,
	onStartReject,
	onCancelReject,
	rejectReason,
	onRejectReasonChange,
	onConfirmReject,
	isSubmittingReject,
	onPreviewDocument,
}: ApplicationCardProps) {
	const statusColors = {
		PENDING: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
		APPROVED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
		REJECTED: 'bg-red-500/10 text-red-400 border-red-500/20',
	}

	const StatusIcon =
		application.status === 'APPROVED'
			? CheckCircle
			: application.status === 'REJECTED'
				? XCircle
				: Clock

	return (
		<div className='bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden'>
			{/* Header - Always visible */}
			<div
				className='p-4 flex items-center justify-between cursor-pointer hover:bg-slate-800/80 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500'
				onClick={onToggle}
				onKeyDown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						e.preventDefault()
						onToggle()
					}
				}}
				role='button'
				tabIndex={0}
				aria-expanded={isExpanded}
			>
				<div className='flex items-center gap-4'>
					<div className='w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-white font-bold'>
						{application.username.charAt(0).toUpperCase()}
					</div>
					<div>
						<div className='flex items-center gap-2'>
							<h3 className='font-semibold text-white'>
								{application.businessName}
							</h3>
							<span
								className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[application.status]}`}
							>
								<StatusIcon className='w-3 h-3 inline mr-1' />
								{application.status}
							</span>
						</div>
						<p className='text-sm text-slate-400'>
							@{application.username} · {application.email}
						</p>
					</div>
				</div>
				<div className='flex items-center gap-4'>
					<span className='text-xs text-slate-500'>
						Submitted{' '}
						{new Date(application.submittedAt).toLocaleDateString('en-US', {
							month: 'short',
							day: 'numeric',
							year: 'numeric',
						})}
					</span>
					{isExpanded ? (
						<ChevronUp className='w-5 h-5 text-slate-400' />
					) : (
						<ChevronDown className='w-5 h-5 text-slate-400' />
					)}
				</div>
			</div>

			{/* Expanded Content */}
			{isExpanded && (
				<div className='border-t border-slate-700/50 p-6 space-y-6'>
					{/* Business Details Grid */}
					<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
						<div className='space-y-4'>
							<h4 className='text-sm font-semibold text-slate-300 uppercase tracking-wide'>
								Business Information
							</h4>
							<div className='space-y-3'>
								<DetailRow
									icon={Building}
									label='Business Name'
									value={application.businessName}
								/>
								<DetailRow
									icon={Mail}
									label='Email'
									value={application.email}
								/>
								<DetailRow
									icon={Phone}
									label='Phone'
									value={application.businessPhone}
								/>
								<DetailRow
									icon={FileText}
									label='Tax ID'
									value={application.taxId}
								/>
								{application.businessLicenseNumber && (
									<DetailRow
										icon={FileText}
										label='License #'
										value={application.businessLicenseNumber}
									/>
								)}
							</div>
						</div>

						<div className='space-y-4'>
							<h4 className='text-sm font-semibold text-slate-300 uppercase tracking-wide'>
								Experience
							</h4>
							<div className='space-y-3'>
								{application.yearsInBusiness !== undefined && (
									<DetailRow
										icon={Calendar}
										label='Years in Business'
										value={`${application.yearsInBusiness} years`}
									/>
								)}
								{application.monthlyInventory !== undefined && (
									<DetailRow
										icon={FileText}
										label='Monthly Inventory'
										value={`${application.monthlyInventory} items`}
									/>
								)}
								<div>
									<p className='text-xs text-slate-500 mb-1'>
										Business Address
									</p>
									<p className='text-sm text-white'>
										{application.businessAddress}
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Description */}
					<div>
						<h4 className='text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2'>
							Business Description
						</h4>
						<p className='text-sm text-slate-400 bg-slate-900/50 p-4 rounded-lg'>
							{application.businessDescription}
						</p>
					</div>

					{/* Documents */}
					{application.documentUrls && application.documentUrls.length > 0 && (
						<div>
							<h4 className='text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2'>
								Uploaded Documents
							</h4>
							<div className='grid grid-cols-2 md:grid-cols-4 gap-3'>
								{application.documentUrls.map((url, idx) => {
									const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(url)
									const isPdf = /\.pdf$/i.test(url)
									
									return (
										<button
											key={idx}
											onClick={() => onPreviewDocument(url, idx)}
											className='group relative aspect-[4/3] bg-slate-900/50 rounded-lg overflow-hidden hover:ring-2 hover:ring-sky-500 transition-all'
										>
											{isImage ? (
												<Image
													src={url}
													alt={`Document ${idx + 1}`}
													fill
													className='object-cover'
													unoptimized
												/>
											) : (
												<div className='absolute inset-0 flex flex-col items-center justify-center text-slate-400'>
													{isPdf ? (
														<FileText className='w-8 h-8 mb-1' />
													) : (
														<FileImage className='w-8 h-8 mb-1' />
													)}
													<span className='text-xs'>Document {idx + 1}</span>
												</div>
											)}
											<div className='absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center'>
												<span className='text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity'>
													Click to view
												</span>
											</div>
										</button>
									)
								})}
							</div>
						</div>
					)}

					{/* Review Notes (if reviewed) */}
					{application.reviewNotes && (
						<div className='bg-slate-900/50 p-4 rounded-lg'>
							<h4 className='text-sm font-semibold text-slate-300 mb-2'>
								Review Notes
							</h4>
							<p className='text-sm text-slate-400'>
								{application.reviewNotes}
							</p>
							{application.reviewedAt && (
								<p className='text-xs text-slate-500 mt-2'>
									Reviewed on{' '}
									{new Date(application.reviewedAt).toLocaleDateString()}
								</p>
							)}
						</div>
					)}

					{/* Actions (only for PENDING) */}
					{application.status === 'PENDING' && (
						<div className='pt-4 border-t border-slate-700/50'>
							{isRejecting ? (
								<div className='space-y-3'>
									<textarea
										value={rejectReason}
										onChange={e => onRejectReasonChange(e.target.value)}
										placeholder='Enter rejection reason...'
										className='w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-500 resize-none'
										rows={3}
									/>
									<div className='flex gap-3'>
										<button
											onClick={onConfirmReject}
											disabled={!rejectReason.trim() || isSubmittingReject}
											className='px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2'
										>
											{isSubmittingReject && (
												<Loader2 className='w-4 h-4 animate-spin' />
											)}
											Confirm Rejection
										</button>
										<button
											onClick={onCancelReject}
											className='px-4 py-2 bg-slate-700 text-white rounded-lg font-medium hover:bg-slate-600'
										>
											Cancel
										</button>
									</div>
								</div>
							) : (
								<div className='flex gap-3'>
									<button
										onClick={onApprove}
										disabled={isApproving}
										className='px-6 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 disabled:opacity-50 flex items-center gap-2'
									>
										{isApproving && (
											<Loader2 className='w-4 h-4 animate-spin' />
										)}
										<CheckCircle className='w-4 h-4' />
										Approve Application
									</button>
									<button
										onClick={onStartReject}
										className='px-6 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg font-medium hover:bg-red-500/20 flex items-center gap-2'
									>
										<XCircle className='w-4 h-4' />
										Reject
									</button>
								</div>
							)}
						</div>
					)}
				</div>
			)}
		</div>
	)
}

function DetailRow({
	icon: Icon,
	label,
	value,
}: {
	icon: typeof Building
	label: string
	value: string
}) {
	return (
		<div className='flex items-center gap-3'>
			<Icon className='w-4 h-4 text-slate-500' />
			<div>
				<p className='text-xs text-slate-500'>{label}</p>
				<p className='text-sm text-white'>{value}</p>
			</div>
		</div>
	)
}

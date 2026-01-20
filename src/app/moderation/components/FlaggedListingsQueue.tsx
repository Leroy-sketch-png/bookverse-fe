'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useFlaggedListings, useReviewFlaggedListing } from '@/hooks/use-moderation'
import { formatCurrency } from '@/lib/utils'
import type {
    FlaggedListing,
    FlagStatus,
    FlagSeverity,
    FlagType,
    ModerationActionRequest,
} from '@/lib/@types/moderation.type'
import {
    Flag,
    AlertCircle,
    CheckCircle,
    XCircle,
    Eye,
    Filter,
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { QueueSkeleton } from './QueueSkeleton'

const severityColors: Record<FlagSeverity, string> = {
    LOW: 'bg-slate-500',
    MEDIUM: 'bg-amber-500',
    HIGH: 'bg-orange-500',
    CRITICAL: 'bg-red-500',
}

const statusColors: Record<FlagStatus, string> = {
    PENDING: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    REVIEWING: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    RESOLVED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    DISMISSED: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
}

const flagTypeLabels: Record<FlagType, string> = {
    SPAM: 'Spam',
    COUNTERFEIT: 'Counterfeit',
    PRICING: 'Pricing Issue',
    INAPPROPRIATE: 'Inappropriate',
    POLICY_VIOLATION: 'Policy Violation',
}

export default function FlaggedListingsQueue() {
    const [statusFilter, setStatusFilter] = useState<FlagStatus | undefined>(
        'PENDING'
    )
    const [severityFilter, setSeverityFilter] = useState<
        FlagSeverity | undefined
    >()
    const [typeFilter, setTypeFilter] = useState<FlagType | undefined>()
    const [page, setPage] = useState(1)
    const [selectedListing, setSelectedListing] = useState<FlaggedListing | null>(
        null
    )

    const { data, isLoading, error } = useFlaggedListings({
        status: statusFilter,
        severity: severityFilter,
        flagType: typeFilter,
        page,
        limit: 20,
    })

    const reviewMutation = useReviewFlaggedListing()

    const handleAction = async (
        flagId: number,
        action: ModerationActionRequest['action'],
        note?: string
    ) => {
        await reviewMutation.mutateAsync({
            flagId,
            request: { action, note },
        })
        setSelectedListing(null)
    }

    if (isLoading) return <QueueSkeleton count={5} />

    if (error) {
        return (
            <div className='flex flex-col items-center justify-center py-16 text-center'>
                <AlertCircle className='w-12 h-12 text-red-400 mb-4' />
                <h3 className='text-lg font-semibold text-white mb-2'>
                    Failed to load flagged listings
                </h3>
                <p className='text-slate-400'>Please try again later.</p>
            </div>
        )
    }

    const listings = data?.result?.data ?? []
    const meta = data?.result?.meta

    return (
        <div className='space-y-6'>
            {/* Filters */}
            <div className='flex flex-wrap gap-4 items-center'>
                <div className='flex items-center gap-2'>
                    <Filter className='w-4 h-4 text-slate-400' />
                    <span className='text-sm text-slate-400'>Filters:</span>
                </div>

                {/* Status Filter */}
                <select
                    value={statusFilter ?? ''}
                    onChange={(e) =>
                        setStatusFilter(
                            (e.target.value as FlagStatus) || undefined
                        )
                    }
                    className='bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500'
                >
                    <option value=''>All Statuses</option>
                    <option value='PENDING'>Pending</option>
                    <option value='REVIEWING'>Reviewing</option>
                    <option value='RESOLVED'>Resolved</option>
                    <option value='DISMISSED'>Dismissed</option>
                </select>

                {/* Severity Filter */}
                <select
                    value={severityFilter ?? ''}
                    onChange={(e) =>
                        setSeverityFilter(
                            (e.target.value as FlagSeverity) || undefined
                        )
                    }
                    className='bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500'
                >
                    <option value=''>All Severities</option>
                    <option value='CRITICAL'>Critical</option>
                    <option value='HIGH'>High</option>
                    <option value='MEDIUM'>Medium</option>
                    <option value='LOW'>Low</option>
                </select>

                {/* Type Filter */}
                <select
                    value={typeFilter ?? ''}
                    onChange={(e) =>
                        setTypeFilter((e.target.value as FlagType) || undefined)
                    }
                    className='bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500'
                >
                    <option value=''>All Types</option>
                    <option value='SPAM'>Spam</option>
                    <option value='COUNTERFEIT'>Counterfeit</option>
                    <option value='PRICING'>Pricing</option>
                    <option value='INAPPROPRIATE'>Inappropriate</option>
                    <option value='POLICY_VIOLATION'>Policy Violation</option>
                </select>
            </div>

            {/* Listings Table */}
            {listings.length === 0 ? (
                <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-12 text-center'>
                    <CheckCircle className='w-12 h-12 text-emerald-400 mx-auto mb-4' />
                    <h3 className='text-lg font-semibold text-white mb-2'>
                        All clear!
                    </h3>
                    <p className='text-slate-400'>
                        No flagged listings match your filters.
                    </p>
                </div>
            ) : (
                <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden'>
                    <div className='overflow-x-auto'>
                        <table className='w-full'>
                            <thead className='bg-slate-900/50'>
                                <tr>
                                    <th className='px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider'>
                                        Listing
                                    </th>
                                    <th className='px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider'>
                                        Flag Type
                                    </th>
                                    <th className='px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider'>
                                        Severity
                                    </th>
                                    <th className='px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider'>
                                        Status
                                    </th>
                                    <th className='px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider'>
                                        Flagged
                                    </th>
                                    <th className='px-4 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider'>
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-slate-700/50'>
                                {listings.map((flag) => (
                                    <tr
                                        key={flag.id}
                                        className='hover:bg-slate-700/30 transition-colors'
                                    >
                                        <td className='px-4 py-4'>
                                            <div className='flex items-center gap-3'>
                                                <div className='w-12 h-16 bg-slate-700 rounded overflow-hidden flex-shrink-0 relative'>
                                                    {flag.listing.imageUrl ? (
                                                        <Image
                                                            src={
                                                                flag.listing
                                                                    .imageUrl
                                                            }
                                                            alt={flag.listing.title}
                                                            fill
                                                            className='object-cover'
                                                        />
                                                    ) : (
                                                        <div className='w-full h-full flex items-center justify-center'>
                                                            <Flag className='w-4 h-4 text-slate-500' />
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className='text-sm font-medium text-white line-clamp-1'>
                                                        {flag.listing.title}
                                                    </p>
                                                    <p className='text-xs text-slate-400'>
                                                        {formatCurrency(flag.listing.price)} ·{' '}
                                                        {flag.listing.seller
                                                            .name}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='px-4 py-4'>
                                            <span className='text-sm text-white'>
                                                {flagTypeLabels[flag.flagType]}
                                            </span>
                                            <p className='text-xs text-slate-400 line-clamp-1'>
                                                {flag.flagReason}
                                            </p>
                                        </td>
                                        <td className='px-4 py-4'>
                                            <span
                                                className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium text-white ${
                                                    severityColors[
                                                        flag.severity
                                                    ]
                                                }`}
                                            >
                                                {flag.severity}
                                            </span>
                                        </td>
                                        <td className='px-4 py-4'>
                                            <span
                                                className={`inline-flex items-center px-2 py-1 rounded border text-xs font-medium ${
                                                    statusColors[flag.status]
                                                }`}
                                            >
                                                {flag.status}
                                            </span>
                                        </td>
                                        <td className='px-4 py-4'>
                                            <span className='text-sm text-slate-400'>
                                                {formatDistanceToNow(
                                                    new Date(flag.flaggedAt),
                                                    { addSuffix: true }
                                                )}
                                            </span>
                                        </td>
                                        <td className='px-4 py-4 text-right'>
                                            <div className='flex items-center justify-end gap-2'>
                                                <button
                                                    type='button'
                                                    onClick={() =>
                                                        setSelectedListing(flag)
                                                    }
                                                    className='p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors'
                                                    title='Review'
                                                    aria-label='Review flagged listing'
                                                >
                                                    <Eye className='w-4 h-4' />
                                                </button>
                                                {flag.status === 'PENDING' && (
                                                    <>
                                                        <button
                                                            type='button'
                                                            onClick={() =>
                                                                handleAction(
                                                                    flag.id,
                                                                    'APPROVE'
                                                                )
                                                            }
                                                            disabled={
                                                                reviewMutation.isPending
                                                            }
                                                            className='p-2 text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors'
                                                            title='Approve'
                                                            aria-label='Approve listing'
                                                        >
                                                            <CheckCircle className='w-4 h-4' />
                                                        </button>
                                                        <button
                                                            type='button'
                                                            onClick={() =>
                                                                handleAction(
                                                                    flag.id,
                                                                    'REMOVE_LISTING'
                                                                )
                                                            }
                                                            disabled={
                                                                reviewMutation.isPending
                                                            }
                                                            className='p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors'
                                                            title='Remove'
                                                            aria-label='Remove listing'
                                                        >
                                                            <XCircle className='w-4 h-4' />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {meta && meta.totalPages > 1 && (
                        <div className='px-4 py-3 border-t border-slate-700/50 flex items-center justify-between'>
                            <p className='text-sm text-slate-400'>
                                Showing page {meta.page} of {meta.totalPages} (
                                {meta.totalItems} items)
                            </p>
                            <div className='flex gap-2'>
                                <button
                                    type='button'
                                    onClick={() => setPage((p) => p - 1)}
                                    disabled={!meta.hasPrev}
                                    className='px-3 py-1 bg-slate-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed'
                                    aria-label='Previous page'
                                >
                                    Previous
                                </button>
                                <button
                                    type='button'
                                    onClick={() => setPage((p) => p + 1)}
                                    disabled={!meta.hasNext}
                                    className='px-3 py-1 bg-slate-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed'
                                    aria-label='Next page'
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Review Modal - simplified inline for now */}
            {selectedListing && (
                <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
                    <div className='bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto'>
                        <div className='p-6 border-b border-slate-700'>
                            <div className='flex items-center justify-between'>
                                <h2 className='text-lg font-semibold text-white'>
                                    Review Flagged Listing
                                </h2>
                                <button
                                    type='button'
                                    onClick={() => setSelectedListing(null)}
                                    className='text-slate-400 hover:text-white'
                                    aria-label='Close review modal'
                                >
                                    <XCircle className='w-5 h-5' />
                                </button>
                            </div>
                        </div>

                        <div className='p-6 space-y-6'>
                            {/* Listing Info */}
                            <div className='flex gap-4'>
                                <div className='w-24 h-32 bg-slate-700 rounded overflow-hidden flex-shrink-0 relative'>
                                    {selectedListing.listing.imageUrl && (
                                        <Image
                                            src={selectedListing.listing.imageUrl}
                                            alt={selectedListing.listing.title}
                                            fill
                                            className='object-cover'
                                        />
                                    )}
                                </div>
                                <div>
                                    <h3 className='text-white font-medium'>
                                        {selectedListing.listing.title}
                                    </h3>
                                    <p className='text-slate-400'>
                                        {formatCurrency(selectedListing.listing.price)}
                                    </p>
                                    <p className='text-sm text-slate-500 mt-2'>
                                        Seller:{' '}
                                        {selectedListing.listing.seller.name}
                                    </p>
                                </div>
                            </div>

                            {/* Flag Details */}
                            <div className='bg-slate-900/50 rounded-lg p-4'>
                                <h4 className='text-sm font-medium text-white mb-2'>
                                    Flag Details
                                </h4>
                                <div className='grid grid-cols-2 gap-4 text-sm'>
                                    <div>
                                        <span className='text-slate-400'>
                                            Type:
                                        </span>
                                        <span className='ml-2 text-white'>
                                            {
                                                flagTypeLabels[
                                                    selectedListing.flagType
                                                ]
                                            }
                                        </span>
                                    </div>
                                    <div>
                                        <span className='text-slate-400'>
                                            Severity:
                                        </span>
                                        <span
                                            className={`ml-2 px-2 py-0.5 rounded text-xs text-white ${
                                                severityColors[
                                                    selectedListing.severity
                                                ]
                                            }`}
                                        >
                                            {selectedListing.severity}
                                        </span>
                                    </div>
                                    <div className='col-span-2'>
                                        <span className='text-slate-400'>
                                            Reason:
                                        </span>
                                        <p className='text-white mt-1'>
                                            {selectedListing.flagReason}
                                        </p>
                                    </div>
                                    <div>
                                        <span className='text-slate-400'>
                                            Confidence:
                                        </span>
                                        <span className='ml-2 text-white'>
                                            {(
                                                selectedListing.confidenceScore *
                                                100
                                            ).toFixed(0)}
                                            %
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className='flex gap-3'>
                                <button
                                    type='button'
                                    onClick={() =>
                                        handleAction(
                                            selectedListing.id,
                                            'APPROVE',
                                            'Reviewed and approved'
                                        )
                                    }
                                    disabled={reviewMutation.isPending}
                                    className='flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50'
                                >
                                    Approve
                                </button>
                                <button
                                    type='button'
                                    onClick={() =>
                                        handleAction(
                                            selectedListing.id,
                                            'REQUEST_CHANGES',
                                            'Changes required'
                                        )
                                    }
                                    disabled={reviewMutation.isPending}
                                    className='flex-1 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50'
                                >
                                    Request Changes
                                </button>
                                <button
                                    type='button'
                                    onClick={() =>
                                        handleAction(
                                            selectedListing.id,
                                            'REMOVE_LISTING',
                                            'Listing removed for policy violation'
                                        )
                                    }
                                    disabled={reviewMutation.isPending}
                                    className='flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50'
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

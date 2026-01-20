'use client'

import { useState } from 'react'
import { useDisputes, useResolveDispute } from '@/hooks/use-moderation'
import type {
    Dispute,
    DisputeStatus,
    ModerationActionRequest,
} from '@/lib/@types/moderation.type'
import { formatCurrency } from '@/lib/utils'
import {
    Scale,
    AlertCircle,
    CheckCircle,
    XCircle,
    Eye,
    User,
    Coins,
    Filter,
    Clock,
    MessageSquare,
    AlertTriangle,
} from 'lucide-react'
import { formatDistanceToNow, format } from 'date-fns'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { EvidenceGrid } from './EvidenceItem'
import { QueueSkeleton } from './QueueSkeleton'

const statusColors: Record<DisputeStatus, string> = {
    OPEN: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    INVESTIGATING: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    AWAITING_RESPONSE: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    RESOLVED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    ESCALATED: 'bg-red-500/10 text-red-400 border-red-500/20',
}

const statusLabels: Record<DisputeStatus, string> = {
    OPEN: 'Open',
    INVESTIGATING: 'Investigating',
    AWAITING_RESPONSE: 'Awaiting Response',
    RESOLVED: 'Resolved',
    ESCALATED: 'Escalated',
}

export default function DisputesQueue() {
    const [statusFilter, setStatusFilter] = useState<DisputeStatus | undefined>(
        'OPEN'
    )
    const [page, setPage] = useState(1)
    const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null)
    const [confirmAction, setConfirmAction] = useState<{
        disputeId: number
        action: ModerationActionRequest['action']
        note: string
        refundBuyer?: boolean
    } | null>(null)

    const { data, isLoading, error } = useDisputes({
        status: statusFilter,
        page,
        limit: 20,
    })

    const resolveMutation = useResolveDispute()

    const handleResolve = async (
        disputeId: number,
        action: ModerationActionRequest['action'],
        note?: string,
        refundBuyer?: boolean
    ) => {
        await resolveMutation.mutateAsync({
            disputeId,
            request: { action, note, refundBuyer },
        })
        setSelectedDispute(null)
    }

    if (isLoading) return <QueueSkeleton count={5} />

    if (error) {
        return (
            <div className='flex flex-col items-center justify-center py-16 text-center'>
                <AlertCircle className='w-12 h-12 text-red-400 mb-4' />
                <h3 className='text-lg font-semibold text-white mb-2'>
                    Failed to load disputes
                </h3>
                <p className='text-slate-400'>Please try again later.</p>
            </div>
        )
    }

    const disputes = data?.result?.data ?? []
    const meta = data?.result?.meta

    return (
        <div className='space-y-6'>
            {/* Filters */}
            <div className='flex flex-wrap gap-4 items-center'>
                <div className='flex items-center gap-2'>
                    <Filter className='w-4 h-4 text-slate-400' />
                    <span className='text-sm text-slate-400'>Status:</span>
                </div>

                <select
                    value={statusFilter ?? ''}
                    onChange={(e) =>
                        setStatusFilter(
                            (e.target.value as DisputeStatus) || undefined
                        )
                    }
                    className='bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500'
                >
                    <option value=''>All Statuses</option>
                    <option value='OPEN'>Open</option>
                    <option value='INVESTIGATING'>Investigating</option>
                    <option value='AWAITING_RESPONSE'>Awaiting Response</option>
                    <option value='RESOLVED'>Resolved</option>
                    <option value='ESCALATED'>Escalated</option>
                </select>
            </div>

            {/* Disputes List */}
            {disputes.length === 0 ? (
                <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-12 text-center'>
                    <CheckCircle className='w-12 h-12 text-emerald-400 mx-auto mb-4' />
                    <h3 className='text-lg font-semibold text-white mb-2'>
                        No disputes found
                    </h3>
                    <p className='text-slate-400'>
                        No disputes match your filters.
                    </p>
                </div>
            ) : (
                <div className='space-y-4'>
                    {disputes.map((dispute) => (
                        <div
                            key={dispute.id}
                            className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 hover:bg-slate-800/70 transition-colors'
                        >
                            <div className='flex items-start justify-between gap-4'>
                                <div className='flex-1'>
                                    {/* Header */}
                                    <div className='flex items-center gap-3 mb-3'>
                                        <span
                                            className={`px-2 py-0.5 rounded border text-xs font-medium ${
                                                statusColors[dispute.status]
                                            }`}
                                        >
                                            {statusLabels[dispute.status]}
                                        </span>
                                        <span className='text-sm text-slate-400'>
                                            Order #{dispute.order.orderNumber}
                                        </span>
                                        <span className='text-sm font-medium text-amber-400'>
                                            {formatCurrency(dispute.disputedAmount)}{' '}
                                            disputed
                                        </span>
                                    </div>

                                    {/* Reason */}
                                    <h3 className='text-white font-medium mb-1'>
                                        {dispute.reason}
                                    </h3>
                                    <p className='text-sm text-slate-400 line-clamp-2 mb-3'>
                                        {dispute.description}
                                    </p>

                                    {/* Parties */}
                                    <div className='flex items-center gap-6 text-xs'>
                                        <div className='flex items-center gap-2'>
                                            <User className='w-3 h-3 text-blue-400' />
                                            <span className='text-slate-400'>
                                                Buyer:
                                            </span>
                                            <span className='text-white'>
                                                {dispute.buyer.name}
                                            </span>
                                            {dispute.buyer.disputeCount > 0 && (
                                                <span className='text-amber-400'>
                                                    (
                                                    {dispute.buyer.disputeCount}{' '}
                                                    prior)
                                                </span>
                                            )}
                                        </div>
                                        <div className='flex items-center gap-2'>
                                            <User className='w-3 h-3 text-purple-400' />
                                            <span className='text-slate-400'>
                                                Seller:
                                            </span>
                                            <span className='text-white'>
                                                {dispute.seller.name}
                                            </span>
                                            {dispute.seller.disputeCount > 0 && (
                                                <span className='text-amber-400'>
                                                    (
                                                    {dispute.seller.disputeCount}{' '}
                                                    prior)
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Seller Response */}
                                    {dispute.sellerResponse && (
                                        <div className='mt-3 p-3 bg-slate-900/50 rounded-lg'>
                                            <div className='flex items-center gap-2 text-xs text-slate-400 mb-1'>
                                                <MessageSquare className='w-3 h-3' />
                                                Seller Response
                                                {dispute.sellerRespondedAt && (
                                                    <span>
                                                        ·{' '}
                                                        {formatDistanceToNow(
                                                            new Date(
                                                                dispute.sellerRespondedAt
                                                            ),
                                                            { addSuffix: true }
                                                        )}
                                                    </span>
                                                )}
                                            </div>
                                            <p className='text-sm text-slate-300'>
                                                {dispute.sellerResponse}
                                            </p>
                                        </div>
                                    )}

                                    {/* Meta */}
                                    <div className='flex items-center gap-4 mt-3 text-xs text-slate-500'>
                                        <div className='flex items-center gap-1'>
                                            <Coins className='w-3 h-3' />
                                            Order total:{' '}
                                            {formatCurrency(dispute.order.total)}
                                        </div>
                                        <div className='flex items-center gap-1'>
                                            <Clock className='w-3 h-3' />
                                            Filed{' '}
                                            {formatDistanceToNow(
                                                new Date(dispute.createdAt),
                                                { addSuffix: true }
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className='flex items-center gap-2'>
                                    <button
                                        type='button'
                                        onClick={() =>
                                            setSelectedDispute(dispute)
                                        }
                                        className='p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors'
                                        title='View Details'
                                        aria-label='View dispute details'
                                    >
                                        <Eye className='w-4 h-4' />
                                    </button>
                                </div>
                            </div>

                            {/* Evidence */}
                            {dispute.evidenceUrls.length > 0 && (
                                <div className='mt-3 pt-3 border-t border-slate-700/50'>
                                    <p className='text-xs text-slate-400 mb-2'>
                                        Evidence ({dispute.evidenceUrls.length}{' '}
                                        files)
                                    </p>
                                    <EvidenceGrid urls={dispute.evidenceUrls} maxVisible={4} size='sm' />
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Pagination */}
                    {meta && meta.totalPages > 1 && (
                        <div className='flex items-center justify-between pt-4'>
                            <p className='text-sm text-slate-400'>
                                Page {meta.page} of {meta.totalPages} (
                                {meta.totalItems} disputes)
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

            {/* Dispute Detail Modal */}
            {selectedDispute && (
                <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
                    <div className='bg-slate-800 border border-slate-700 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto'>
                        <div className='p-6 border-b border-slate-700'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <h2 className='text-lg font-semibold text-white'>
                                        Dispute Resolution
                                    </h2>
                                    <p className='text-sm text-slate-400'>
                                        Order #{selectedDispute.order.orderNumber}
                                    </p>
                                </div>
                                <button
                                    type='button'
                                    onClick={() => setSelectedDispute(null)}
                                    className='text-slate-400 hover:text-white'
                                    aria-label='Close dispute details'
                                >
                                    <XCircle className='w-5 h-5' />
                                </button>
                            </div>
                        </div>

                        <div className='p-6 space-y-6'>
                            {/* Dispute Summary */}
                            <div className='grid grid-cols-2 gap-4'>
                                <div className='bg-slate-900/50 rounded-lg p-4'>
                                    <h4 className='text-sm font-medium text-white mb-2'>
                                        Dispute Details
                                    </h4>
                                    <div className='space-y-2 text-sm'>
                                        <div>
                                            <span className='text-slate-400'>
                                                Reason:
                                            </span>
                                            <span className='ml-2 text-white'>
                                                {selectedDispute.reason}
                                            </span>
                                        </div>
                                        <div>
                                            <span className='text-slate-400'>
                                                Amount:
                                            </span>
                                            <span className='ml-2 text-amber-400 font-medium'>
                                                $
                                                {selectedDispute.disputedAmount.toFixed(
                                                    2
                                                )}
                                            </span>
                                        </div>
                                        <div>
                                            <span className='text-slate-400'>
                                                Order Total:
                                            </span>
                                            <span className='ml-2 text-white'>
                                                $
                                                {selectedDispute.order.total.toFixed(
                                                    2
                                                )}
                                            </span>
                                        </div>
                                        <div>
                                            <span className='text-slate-400'>
                                                Filed:
                                            </span>
                                            <span className='ml-2 text-white'>
                                                {format(
                                                    new Date(
                                                        selectedDispute.createdAt
                                                    ),
                                                    'PPP'
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className='bg-slate-900/50 rounded-lg p-4'>
                                    <h4 className='text-sm font-medium text-white mb-2'>
                                        Parties
                                    </h4>
                                    <div className='space-y-3'>
                                        <div>
                                            <p className='text-xs text-blue-400 mb-1'>
                                                Buyer
                                            </p>
                                            <p className='text-white'>
                                                {selectedDispute.buyer.name}
                                            </p>
                                            <p className='text-xs text-slate-400'>
                                                {selectedDispute.buyer.email}
                                            </p>
                                            <p className='text-xs text-slate-500'>
                                                Rating:{' '}
                                                {selectedDispute.buyer.rating ??
                                                    'N/A'}{' '}
                                                ·{' '}
                                                {
                                                    selectedDispute.buyer
                                                        .disputeCount
                                                }{' '}
                                                disputes
                                            </p>
                                        </div>
                                        <div>
                                            <p className='text-xs text-purple-400 mb-1'>
                                                Seller
                                            </p>
                                            <p className='text-white'>
                                                {selectedDispute.seller.name}
                                            </p>
                                            <p className='text-xs text-slate-400'>
                                                {selectedDispute.seller.email}
                                            </p>
                                            <p className='text-xs text-slate-500'>
                                                Rating:{' '}
                                                {selectedDispute.seller.rating ??
                                                    'N/A'}{' '}
                                                ·{' '}
                                                {
                                                    selectedDispute.seller
                                                        .disputeCount
                                                }{' '}
                                                disputes
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <h4 className='text-sm font-medium text-white mb-2'>
                                    Buyer&apos;s Description
                                </h4>
                                <p className='text-slate-300 bg-slate-900/50 rounded-lg p-4'>
                                    {selectedDispute.description}
                                </p>
                            </div>

                            {/* Seller Response */}
                            {selectedDispute.sellerResponse && (
                                <div>
                                    <h4 className='text-sm font-medium text-white mb-2'>
                                        Seller&apos;s Response
                                    </h4>
                                    <p className='text-slate-300 bg-slate-900/50 rounded-lg p-4'>
                                        {selectedDispute.sellerResponse}
                                    </p>
                                </div>
                            )}

                            {/* Evidence */}
                            {selectedDispute.evidenceUrls.length > 0 && (
                                <div>
                                    <h4 className='text-sm font-medium text-white mb-2'>
                                        Evidence
                                    </h4>
                                    <EvidenceGrid urls={selectedDispute.evidenceUrls} size='md' />
                                </div>
                            )}

                            {/* Resolution Actions */}
                            {(selectedDispute.status === 'OPEN' ||
                                selectedDispute.status === 'INVESTIGATING' ||
                                selectedDispute.status ===
                                    'AWAITING_RESPONSE') && (
                                <div className='border-t border-slate-700 pt-6'>
                                    <h4 className='text-sm font-medium text-white mb-4'>
                                        Resolve Dispute
                                    </h4>
                                    <div className='grid grid-cols-2 gap-3'>
                                        <button
                                            type='button'
                                            onClick={() =>
                                                handleResolve(
                                                    selectedDispute.id,
                                                    'REFUND_ORDER',
                                                    'Full refund issued to buyer',
                                                    true
                                                )
                                            }
                                            disabled={resolveMutation.isPending}
                                            className='py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50'
                                        >
                                            <Coins className='w-4 h-4 inline mr-2' />
                                            Full Refund to Buyer
                                        </button>
                                        <button
                                            type='button'
                                            onClick={() =>
                                                handleResolve(
                                                    selectedDispute.id,
                                                    'DISMISS',
                                                    'Dispute dismissed - no refund',
                                                    false
                                                )
                                            }
                                            disabled={resolveMutation.isPending}
                                            className='py-3 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50'
                                        >
                                            Dismiss (Favor Seller)
                                        </button>
                                        <button
                                            type='button'
                                            onClick={() =>
                                                handleResolve(
                                                    selectedDispute.id,
                                                    'WARN_USER',
                                                    'Partial resolution - warning issued'
                                                )
                                            }
                                            disabled={resolveMutation.isPending}
                                            className='py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50'
                                        >
                                            Warn Seller
                                        </button>
                                        <button
                                            type='button'
                                            onClick={() =>
                                                setConfirmAction({
                                                    disputeId: selectedDispute.id,
                                                    action: 'SUSPEND_USER',
                                                    note: 'Seller suspended for dispute pattern',
                                                })
                                            }
                                            disabled={resolveMutation.isPending}
                                            className='py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50'
                                        >
                                            <AlertTriangle className='w-4 h-4 inline mr-2' />
                                            Suspend Seller
                                        </button>
                                    </div>

                                    {/* Escalate Option */}
                                    <div className='mt-4 pt-4 border-t border-slate-700'>
                                        <button
                                            type='button'
                                            onClick={() =>
                                                handleResolve(
                                                    selectedDispute.id,
                                                    'WARN_USER', // Using WARN as escalation marker
                                                    'Escalated to senior moderator for review'
                                                )
                                            }
                                            disabled={resolveMutation.isPending}
                                            className='w-full py-2 border border-orange-500/50 text-orange-400 hover:bg-orange-500/10 rounded-lg font-medium transition-colors disabled:opacity-50'
                                        >
                                            <Scale className='w-4 h-4 inline mr-2' />
                                            Escalate to Senior Moderator
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Resolution Info */}
                            {selectedDispute.resolution && (
                                <div className='bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-4'>
                                    <h4 className='text-sm font-medium text-emerald-400 mb-2'>
                                        Resolution
                                    </h4>
                                    <p className='text-slate-300'>
                                        {selectedDispute.resolution}
                                    </p>
                                    {selectedDispute.refundAmount && (
                                        <p className='text-sm text-emerald-400 mt-2'>
                                            Refund: $
                                            {selectedDispute.refundAmount.toFixed(
                                                2
                                            )}
                                        </p>
                                    )}
                                    {selectedDispute.resolvedAt && (
                                        <p className='text-xs text-slate-500 mt-2'>
                                            Resolved on{' '}
                                            {format(
                                                new Date(
                                                    selectedDispute.resolvedAt
                                                ),
                                                'PPP'
                                            )}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Confirmation Dialog for Destructive Actions */}
            <AlertDialog open={!!confirmAction} onOpenChange={(open) => !open && setConfirmAction(null)}>
                <AlertDialogContent className='bg-slate-800 border-slate-700'>
                    <AlertDialogHeader>
                        <AlertDialogTitle className='text-white'>
                            Confirm Suspension
                        </AlertDialogTitle>
                        <AlertDialogDescription className='text-slate-400'>
                            Are you sure you want to suspend this seller? This action will:
                            <ul className='list-disc list-inside mt-2 space-y-1'>
                                <li>Immediately suspend the seller&apos;s account</li>
                                <li>Hide all their active listings</li>
                                <li>Notify the seller via email</li>
                            </ul>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className='bg-slate-700 text-white border-slate-600 hover:bg-slate-600'>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                if (confirmAction) {
                                    handleResolve(
                                        confirmAction.disputeId,
                                        confirmAction.action,
                                        confirmAction.note,
                                        confirmAction.refundBuyer
                                    )
                                    setConfirmAction(null)
                                }
                            }}
                            className='bg-red-600 hover:bg-red-700 text-white'
                        >
                            Yes, Suspend Seller
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}

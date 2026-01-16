'use client'

/**
 * ListingReviews Component — Transaction-Based (Marketplace Model)
 *
 * Shows reviews for a specific listing from verified purchasers.
 * Reviews build SELLER TRUST in the marketplace.
 *
 * Note: New reviews can only be created from Order Detail page
 * after the order is delivered. Edit/delete only allowed on own reviews.
 */

import Image from 'next/image'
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
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Label } from '@/components/ui/label'
import { LoadingButton } from '@/components/ui/loading-button'
import { Textarea } from '@/components/ui/textarea'
import {
	useDeleteReview,
	useGetListingReviews,
	useGetListingRatingStats,
	useMarkReviewHelpful,
	useUpdateReview,
} from '@/hooks/use-reviews'
import { Review } from '@/lib/@types'
import { useAuthStore, useUserStore } from '@/store'
import { MoreVertical, Pencil, Star, ThumbsUp, Trash2, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'

interface ListingReviewsProps {
	listingId: number
	sellerId: number
}

export default function BookReviews({ listingId, sellerId }: ListingReviewsProps) {
	const { user } = useUserStore()
	const { hasHydrated } = useAuthStore()
	const { data: reviewsData, isLoading } = useGetListingReviews(listingId)
	const { data: stats } = useGetListingRatingStats(listingId)
	const { mutate: updateReview, isPending: isUpdating } = useUpdateReview()
	const { mutate: deleteReview, isPending: isDeleting } = useDeleteReview()
	const { mutate: markHelpful } = useMarkReviewHelpful()

	const [showReviewForm, setShowReviewForm] = useState(false)
	const [rating, setRating] = useState(5)
	const [comment, setComment] = useState('')
	const [editingReviewId, setEditingReviewId] = useState<number | null>(null)
	const [reviewToDelete, setReviewToDelete] = useState<number | null>(null)

	const reviews = reviewsData?.data || []
	const ratingStats = stats || {
		averageRating: 0,
		totalReviews: 0,
		ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
	}

	// Check if current user has a review on this listing
	const userReview =
		user && hasHydrated
			? reviews.find((review: Review) => review.isCurrentUserReview)
			: null

	const handleSubmitReview = () => {
		if (!comment.trim() || !editingReviewId) {
			return
		}

		// Only editing is supported from listing detail page
		// New reviews must be created from Order Detail page (with valid orderId)
		updateReview(
			{
				reviewId: editingReviewId,
				listingId,
				sellerId,
				data: { rating, comment: comment.trim() },
			},
			{
				onSuccess: () => {
					setComment('')
					setRating(5)
					setShowReviewForm(false)
					setEditingReviewId(null)
				},
			},
		)
	}

	const handleEditReview = (
		reviewId: number,
		currentRating: number,
		currentComment: string,
	) => {
		setEditingReviewId(reviewId)
		setRating(currentRating)
		setComment(currentComment)
		setShowReviewForm(true)
	}

	const handleDeleteReview = (reviewId: number) => {
		setReviewToDelete(reviewId)
	}

	const confirmDeleteReview = () => {
		if (reviewToDelete) {
			deleteReview({ reviewId: reviewToDelete, listingId, sellerId })
			setReviewToDelete(null)
		}
	}

	const handleCancelEdit = () => {
		setShowReviewForm(false)
		setComment('')
		setRating(5)
		setEditingReviewId(null)
	}

	const handleHelpfulClick = (review: Review) => {
		if (!review.userHasVotedHelpful) {
			markHelpful({ reviewId: review.id, listingId, sellerId })
		}
	}

	const renderStars = (
		rating: number,
		interactive = false,
		onRate?: (rate: number) => void,
	) => {
		return (
			<div className='flex gap-1'>
				{[1, 2, 3, 4, 5].map(star => (
					<button
						key={star}
						type='button'
						onClick={() => interactive && onRate?.(star)}
						disabled={!interactive}
						className={interactive ? 'hover:scale-110 transition' : ''}
					>
						<Star
							className={`h-5 w-5 ${
								star <= rating
									? 'fill-gold text-gold'
									: 'text-stone'
							}`}
						/>
					</button>
				))}
			</div>
		)
	}

	const renderRatingBar = (stars: number, count: number) => {
		const percentage =
			ratingStats.totalReviews > 0 ? (count / ratingStats.totalReviews) * 100 : 0

		return (
			<div className='flex items-center gap-3 text-sm'>
				<span className='w-12 text-right'>{stars} star</span>
				<div className='flex-1 bg-linen rounded-full h-2'>
					<div
						className='bg-gold h-2 rounded-full'
						style={{ width: `${percentage}%` }}
					/>
				</div>
				<span className='w-12 text-muted-foreground'>{count}</span>
			</div>
		)
	}

	if (isLoading) {
		return (
			<div className='flex justify-center py-8'>
				<LoadingButton text='Loading reviews...' />
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			{/* Rating Summary */}
			<div className='border rounded-lg p-6'>
				<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
					{/* Average Rating */}
					<div className='text-center md:text-left'>
						<div className='text-5xl font-bold mb-2'>
							{ratingStats.averageRating.toFixed(1)}
						</div>
						<div className='flex justify-center md:justify-start mb-2'>
							{renderStars(Math.round(ratingStats.averageRating))}
						</div>
						<p className='text-muted-foreground'>
							{ratingStats.totalReviews}{' '}
							{ratingStats.totalReviews === 1 ? 'review' : 'reviews'}
						</p>
					</div>

					{/* Rating Distribution */}
					<div className='space-y-2'>
						{[5, 4, 3, 2, 1].map(stars => (
							<div key={stars}>
								{renderRatingBar(
									stars,
									ratingStats.ratingDistribution[
										stars as keyof typeof ratingStats.ratingDistribution
									],
								)}
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Info Banner */}
			{user && hasHydrated && !showReviewForm && (
				<>
					{userReview ? (
						<div className='border rounded-lg p-4 bg-parchment'>
							<p className='text-sm text-muted-foreground mb-2'>
								You&apos;ve reviewed this listing. You can edit or delete
								your review from the list below.
							</p>
						</div>
					) : (
						<div className='border rounded-lg p-4 bg-muted/30'>
							<p className='text-sm text-muted-foreground'>
								💡 Reviews can only be written after your order is delivered.
								This ensures authentic, helpful reviews for all buyers.
							</p>
						</div>
					)}
				</>
			)}

			{/* Review Form (Edit only) */}
			{showReviewForm && (
				<div className='border rounded-lg p-6 bg-muted/20'>
					<h3 className='font-semibold text-lg mb-4'>
						Edit Your Review
					</h3>

					<div className='space-y-4'>
						<div>
							<Label>Your Rating</Label>
							<div className='mt-2'>{renderStars(rating, true, setRating)}</div>
						</div>

						<div>
							<Label htmlFor='comment'>Your Review</Label>
							<Textarea
								id='comment'
								placeholder='Share your experience with this seller...'
								value={comment}
								onChange={e => setComment(e.target.value)}
								rows={4}
								className='mt-2'
							/>
						</div>

						<div className='flex gap-3'>
							<Button
								onClick={handleSubmitReview}
								disabled={isUpdating || !comment.trim()}
							>
								{isUpdating ? 'Updating...' : 'Update Review'}
							</Button>
							<Button variant='outline' onClick={handleCancelEdit}>
								Cancel
							</Button>
						</div>
					</div>
				</div>
			)}

			{/* Reviews List */}
			<div className='space-y-4'>
				{reviews.length === 0 ? (
					<div className='text-center py-16 px-4'>
						<div className='w-16 h-16 mx-auto mb-4 rounded-full bg-linen flex items-center justify-center'>
							<Star className='w-8 h-8 text-walnut' />
						</div>
						<h3 className='text-lg font-semibold text-charcoal mb-2'>
							No reviews yet
						</h3>
						<p className='text-sm text-walnut max-w-sm mx-auto'>
							Be the first to share your thoughts! Purchase this book and leave a review after delivery.
						</p>
					</div>
				) : (
					reviews.map((review: Review) => {
						const isOwner = review.isCurrentUserReview
						return (
							<div key={review.id} className='border rounded-lg p-6'>
								{/* Review Header */}
								<div className='flex items-start justify-between mb-3'>
									<div className='flex-1'>
										<div className='flex items-center gap-3 mb-2'>
											{/* Avatar */}
											{review.reviewerAvatarUrl ? (
												<Image 
													src={review.reviewerAvatarUrl} 
													alt={review.reviewerName}
													width={40}
													height={40}
													className='w-10 h-10 rounded-full object-cover'
												/>
											) : (
												<div className='w-10 h-10 bg-stone rounded-full flex items-center justify-center font-semibold'>
													{review.reviewerInitials}
												</div>
											)}
											<div>
												<p className='font-semibold'>{review.reviewerName}</p>
												<div className='flex items-center gap-2'>
													{renderStars(review.rating)}
													{review.verifiedPurchase && (
														<span className='text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded flex items-center gap-1'>
															<CheckCircle2 className='h-3 w-3' />
															Verified Purchase
														</span>
													)}
												</div>
											</div>
										</div>
									</div>
									<div className='flex items-center gap-2'>
										<span className='text-sm text-muted-foreground'>
											{new Date(review.createdAt).toLocaleDateString('en-US', {
												month: 'short',
												day: 'numeric',
												year: 'numeric',
											})}
										</span>
										{isOwner && (
											<DropdownMenu>
												<DropdownMenuTrigger asChild>
													<button className='p-2 hover:bg-parchment rounded-full transition'>
														<MoreVertical className='h-4 w-4' />
													</button>
												</DropdownMenuTrigger>
												<DropdownMenuContent align='end'>
													<DropdownMenuItem
														onClick={() =>
															handleEditReview(
																review.id,
																review.rating,
																review.comment,
															)
														}
														disabled={isDeleting}
													>
														<Pencil className='h-4 w-4 mr-2' />
														Edit Review
													</DropdownMenuItem>
													<DropdownMenuItem
														onClick={() => handleDeleteReview(review.id)}
														disabled={isDeleting}
														className='text-red-600 focus:text-red-600'
													>
														<Trash2 className='h-4 w-4 mr-2' />
														{isDeleting ? 'Deleting...' : 'Delete Review'}
													</DropdownMenuItem>
												</DropdownMenuContent>
											</DropdownMenu>
										)}
									</div>
								</div>

								{/* Review Content */}
								<p className='text-walnut mb-4 leading-relaxed'>
									{review.comment}
								</p>

								{/* Helpful Button */}
								<div className='flex items-center gap-4'>
									<button
										onClick={() => handleHelpfulClick(review)}
										disabled={review.isCurrentUserReview}
										className={`flex items-center gap-2 text-sm transition ${
											review.userHasVotedHelpful
												? 'text-burgundy'
												: review.isCurrentUserReview
												? 'text-stone cursor-not-allowed'
												: 'text-muted-foreground hover:text-foreground'
										}`}
									>
										<ThumbsUp className={`h-4 w-4 ${review.userHasVotedHelpful ? 'fill-current' : ''}`} />
										<span>Helpful ({review.helpfulCount})</span>
									</button>
								</div>
							</div>
						)
					})
				)}
			</div>

			{/* Delete Review Confirmation Dialog */}
			<AlertDialog open={!!reviewToDelete} onOpenChange={() => setReviewToDelete(null)}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Delete your review?</AlertDialogTitle>
						<AlertDialogDescription>
							Are you sure you want to delete this review? This action cannot be undone.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction 
							onClick={confirmDeleteReview} 
							className='bg-red-600 hover:bg-red-700'
							disabled={isDeleting}
						>
							{isDeleting ? 'Deleting...' : 'Delete'}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}

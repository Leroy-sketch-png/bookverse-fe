'use client'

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
	useCreateReview,
	useDeleteReview,
	useGetBookReviews,
	useMarkReviewHelpful,
	useUpdateReview,
} from '@/hooks/use-reviews'
import { CreateReviewDto } from '@/lib/@types'
import { useAuthStore, useUserStore } from '@/store'
import { MoreVertical, Pencil, Star, ThumbsUp, Trash2 } from 'lucide-react'
import { useState } from 'react'

export default function BookReviews({ bookId }: { bookId: string }) {
	const { user } = useUserStore()
	const { hasHydrated } = useAuthStore()
	const { data: reviewsData, isLoading } = useGetBookReviews(bookId)
	const { mutate: createReview, isPending: isSubmitting } = useCreateReview()
	const { mutate: updateReview, isPending: isUpdating } = useUpdateReview()
	const { mutate: deleteReview, isPending: isDeleting } = useDeleteReview()
	const { mutate: markHelpful } = useMarkReviewHelpful()

	const [showReviewForm, setShowReviewForm] = useState(false)
	const [rating, setRating] = useState(5)
	const [comment, setComment] = useState('')
	const [editingReviewId, setEditingReviewId] = useState<string | null>(null)
	const [reviewToDelete, setReviewToDelete] = useState<string | null>(null)

	const reviews = reviewsData?.result?.reviews || []
	const stats = reviewsData?.result?.stats || {
		averageRating: 0,
		totalReviews: 0,
		ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
	}

	// Check if current user has already reviewed this book
	const userReview =
		user && hasHydrated
			? reviews.find((review: any) => review.userId === user.id)
			: null

	const handleSubmitReview = () => {
		if (!comment.trim()) {
			return
		}

		if (editingReviewId) {
			// Update existing review
			updateReview(
				{
					bookId,
					reviewId: editingReviewId,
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
		} else {
			// Create new review
			const reviewData: CreateReviewDto = {
				listingId: parseInt(bookId, 10),
				orderId: 0, // TODO: should get from order context
				rating,
				comment: comment.trim(),
			}

			createReview(reviewData, {
				onSuccess: () => {
					setComment('')
					setRating(5)
					setShowReviewForm(false)
				},
			})
		}
	}

	const handleEditReview = (
		reviewId: string,
		currentRating: number,
		currentComment: string,
	) => {
		setEditingReviewId(reviewId)
		setRating(currentRating)
		setComment(currentComment)
		setShowReviewForm(true)
	}

	const handleDeleteReview = (reviewId: string) => {
		setReviewToDelete(reviewId)
	}

	const confirmDeleteReview = () => {
		if (reviewToDelete) {
			deleteReview({ bookId, reviewId: reviewToDelete })
			setReviewToDelete(null)
		}
	}

	const handleCancelEdit = () => {
		setShowReviewForm(false)
		setComment('')
		setRating(5)
		setEditingReviewId(null)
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
									? 'fill-yellow-400 text-yellow-400'
									: 'text-gray-300'
							}`}
						/>
					</button>
				))}
			</div>
		)
	}

	const renderRatingBar = (stars: number, count: number) => {
		const percentage =
			stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0

		return (
			<div className='flex items-center gap-3 text-sm'>
				<span className='w-12 text-right'>{stars} star</span>
				<div className='flex-1 bg-gray-200 rounded-full h-2'>
					<div
						className='bg-yellow-400 h-2 rounded-full'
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
							{stats.averageRating.toFixed(1)}
						</div>
						<div className='flex justify-center md:justify-start mb-2'>
							{renderStars(Math.round(stats.averageRating))}
						</div>
						<p className='text-muted-foreground'>
							{stats.totalReviews}{' '}
							{stats.totalReviews === 1 ? 'review' : 'reviews'}
						</p>
					</div>

					{/* Rating Distribution */}
					<div className='space-y-2'>
						{[5, 4, 3, 2, 1].map(stars => (
							<div key={stars}>
								{renderRatingBar(
									stars,
									stats.ratingDistribution[
										stars as keyof typeof stats.ratingDistribution
									],
								)}
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Write Review Button */}
			{user && hasHydrated && !showReviewForm && (
				<>
					{userReview ? (
						<div className='border rounded-lg p-4 bg-blue-50/50'>
							<p className='text-sm text-muted-foreground mb-2'>
								You&apos;ve already reviewed this book. You can edit or delete
								your review from the list below.
							</p>
						</div>
					) : (
						// TODO: Vision requires verified purchase to write review
						// For now, show informative message instead of broken review form
						<div className='border rounded-lg p-4 bg-muted/30'>
							<p className='text-sm text-muted-foreground'>
								💡 Reviews can only be written after purchasing this book.
								This ensures authentic, helpful reviews for all buyers.
							</p>
						</div>
					)}
				</>
			)}

			{/* Review Form */}
			{showReviewForm && (
				<div className='border rounded-lg p-6 bg-muted/20'>
					<h3 className='font-semibold text-lg mb-4'>
						{editingReviewId ? 'Edit Your Review' : 'Write Your Review'}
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
								placeholder='Share your thoughts about this book...'
								value={comment}
								onChange={e => setComment(e.target.value)}
								rows={4}
								className='mt-2'
							/>
						</div>

						<div className='flex gap-3'>
							<Button
								onClick={handleSubmitReview}
								disabled={isSubmitting || isUpdating || !comment.trim()}
							>
								{isSubmitting || isUpdating
									? editingReviewId
										? 'Updating...'
										: 'Submitting...'
									: editingReviewId
										? 'Update Review'
										: 'Submit Review'}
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
					<div className='text-center py-12 text-muted-foreground'>
						<p>No reviews yet. Be the first to review this book!</p>
					</div>
				) : (
					reviews.map((review: any) => {
						const isOwner = user && hasHydrated && review.userId === user.id
						return (
							<div key={review.id} className='border rounded-lg p-6'>
								{/* Review Header */}
								<div className='flex items-start justify-between mb-3'>
									<div className='flex-1'>
										<div className='flex items-center gap-3 mb-2'>
											<div className='w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center font-semibold'>
												{review.userName.charAt(0).toUpperCase()}
											</div>
											<div>
												<p className='font-semibold'>{review.userName}</p>
												<div className='flex items-center gap-2'>
													{renderStars(review.rating)}
													{review.verified && (
														<span className='text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded'>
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
													<button className='p-2 hover:bg-gray-100 rounded-full transition'>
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
								<p className='text-gray-700 mb-4 leading-relaxed'>
									{review.comment}
								</p>

								{/* Helpful Button */}
								<div className='flex items-center gap-4'>
									<button
										onClick={() => markHelpful({ bookId, reviewId: review.id })}
										className='flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition'
									>
										<ThumbsUp className='h-4 w-4' />
										<span>Helpful ({review.helpful})</span>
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

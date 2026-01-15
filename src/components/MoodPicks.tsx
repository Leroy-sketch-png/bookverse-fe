'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useQuickMood } from '@/hooks/use-mood'
import { designTokens } from '@/lib/design-tokens'
import { MOOD_PRESETS, MoodCategory, ReadingMood, MoodRecommendation } from '@/lib/@types/mood.type'
import { Sparkles, RefreshCw, ChevronRight, Star, BookOpen, Coffee, Moon, Sun, Zap, Heart, Brain } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import routes from '@/configs/routes'

/**
 * MoodPicks — AI-Powered Reading Mood Discovery
 * 
 * Philosophy: This isn't a recommendation widget. It's an experience.
 * The user should feel like they walked into a curated bookshop
 * where the bookseller knows exactly what they need today.
 * 
 * Literary aesthetic. Atmospheric. Almost magical.
 */

// Mood icons mapped for visual richness
const moodIcons: Record<string, React.ReactNode> = {
	cozy: <Coffee className="w-5 h-5" />,
	mysterious: <Moon className="w-5 h-5" />,
	adventurous: <Zap className="w-5 h-5" />,
	romantic: <Heart className="w-5 h-5" />,
	intellectual: <Brain className="w-5 h-5" />,
	melancholic: <Moon className="w-5 h-5" />,
	inspiring: <Sun className="w-5 h-5" />,
	relaxed: <Coffee className="w-5 h-5" />,
}

// Curated mood palette for visual variety
const moodColors: Record<string, { bg: string; accent: string; text: string }> = {
	cozy: { bg: '#FDF7F0', accent: designTokens.colors.copper, text: designTokens.colors.walnut },
	mysterious: { bg: '#1E293B', accent: '#8B5CF6', text: '#E2E8F0' },
	adventurous: { bg: '#ECFDF5', accent: designTokens.colors.forest, text: designTokens.colors.charcoal },
	romantic: { bg: '#FDF2F8', accent: designTokens.colors.burgundy, text: designTokens.colors.charcoal },
	intellectual: { bg: '#EFF6FF', accent: designTokens.colors.navy, text: designTokens.colors.charcoal },
	melancholic: { bg: '#F1F5F9', accent: '#64748B', text: designTokens.colors.charcoal },
	inspiring: { bg: '#FFFBEB', accent: designTokens.colors.gold, text: designTokens.colors.charcoal },
	relaxed: { bg: '#F0FDF4', accent: '#22C55E', text: designTokens.colors.charcoal },
}

// Quick mood options for the selector
const QUICK_MOODS = [
	{ name: 'cozy', label: 'Cozy', icon: <Coffee className="w-4 h-4" /> },
	{ name: 'mysterious', label: 'Mysterious', icon: <Moon className="w-4 h-4" /> },
	{ name: 'adventurous', label: 'Adventurous', icon: <Zap className="w-4 h-4" /> },
	{ name: 'romantic', label: 'Romantic', icon: <Heart className="w-4 h-4" /> },
	{ name: 'intellectual', label: 'Intellectual', icon: <Brain className="w-4 h-4" /> },
]

// Book card for mood recommendations
const MoodBookCard = ({ book, index, moodColor }: { book: MoodRecommendation; index: number; moodColor: typeof moodColors.cozy }) => {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: index * 0.1, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
		>
			<Link
				href={routes.listings.detail(book.listingId)}
				className="group block rounded overflow-hidden transition-all duration-300 hover:shadow-literary-lg"
				style={{ backgroundColor: designTokens.colors.ivory }}
			>
				{/* Book Cover */}
				<div className="relative aspect-[2/3] overflow-hidden">
					{book.coverUrl ? (
						<img
							src={book.coverUrl}
							alt={book.title}
							className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
						/>
					) : (
						<div 
							className="w-full h-full flex items-center justify-center"
							style={{ backgroundColor: designTokens.colors.parchment }}
						>
							<BookOpen className="w-12 h-12 opacity-40" style={{ color: designTokens.colors.walnut }} />
						</div>
					)}
					
					{/* Match Score Badge */}
					<div 
						className="absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1 backdrop-blur-sm"
						style={{ 
							backgroundColor: 'rgba(255,255,255,0.9)',
							color: moodColor.accent
						}}
					>
						<Star className="w-3 h-3 fill-current" />
						{book.matchScore}%
					</div>
				</div>

				{/* Book Info */}
				<div className="p-4">
					<h4 
						className="font-semibold text-sm line-clamp-2 mb-1 transition-colors group-hover:opacity-80"
						style={{ 
							color: designTokens.colors.charcoal,
							fontFamily: designTokens.typography.fontFamily.serif
						}}
					>
						{book.title}
					</h4>
					<p 
						className="text-xs mb-2 opacity-70"
						style={{ color: designTokens.colors.walnut }}
					>
						{book.author}
					</p>
					
					{/* Why This Fits */}
					<p 
						className="text-xs line-clamp-2 italic opacity-60 mb-3"
						style={{ 
							color: designTokens.colors.charcoal,
							fontFamily: designTokens.typography.fontFamily.serif
						}}
					>
						&quot;{book.whyThisFits}&quot;
					</p>

					{/* Price & Condition */}
					<div className="flex items-center justify-between">
						<span 
							className="font-bold text-sm"
							style={{ color: moodColor.accent }}
						>
							${book.price.toFixed(2)}
						</span>
						<span 
							className="text-xs px-2 py-0.5 rounded-full"
							style={{ 
								backgroundColor: `${moodColor.accent}15`,
								color: moodColor.accent
							}}
						>
							{book.condition.replace('_', ' ')}
						</span>
					</div>
				</div>
			</Link>
		</motion.div>
	)
}

// Loading skeleton for mood picks
const MoodPicksSkeleton = () => (
	<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
		{Array.from({ length: 6 }).map((_, i) => (
			<div key={i} className="rounded overflow-hidden" style={{ backgroundColor: designTokens.colors.ivory }}>
				<Skeleton className="aspect-[2/3]" />
				<div className="p-4 space-y-2">
					<Skeleton className="h-4 w-3/4" />
					<Skeleton className="h-3 w-1/2" />
					<Skeleton className="h-8 w-full" />
				</div>
			</div>
		))}
	</div>
)

const MoodPicks = () => {
	const [selectedMood, setSelectedMood] = useState<string>('cozy')
	const { data: moodData, isLoading, error, refetch, isFetching } = useQuickMood(selectedMood, 6)
	
	const currentMoodColor = moodColors[selectedMood] || moodColors.cozy

	// Don't render if AI is not available
	if (error && !isLoading) {
		return null // Graceful degradation — just hide the section
	}

	return (
		<section className="relative overflow-hidden rounded transition-colors duration-500" style={{ backgroundColor: currentMoodColor.bg }}>
			{/* Atmospheric Background Pattern */}
			<div 
				className="absolute inset-0 opacity-5 pointer-events-none"
				style={{
					backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%23000' fill-rule='evenodd'/%3E%3C/svg%3E")`,
				}}
			/>

			<div className="relative z-10 p-6 md:p-8">
				{/* Header */}
				<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
					<div className="flex items-center gap-3">
						<div 
						className="w-10 h-10 rounded-sm flex items-center justify-center"
							style={{ backgroundColor: `${currentMoodColor.accent}20` }}
						>
							<Sparkles className="w-5 h-5" style={{ color: currentMoodColor.accent }} />
						</div>
						<div>
							<h2 
								className="text-xl font-bold"
								style={{ 
									color: currentMoodColor.text,
									fontFamily: designTokens.typography.fontFamily.serif
								}}
							>
								Today&apos;s Mood Picks
							</h2>
							<p 
								className="text-sm opacity-70"
								style={{ color: currentMoodColor.text }}
							>
								AI-curated reads for how you&apos;re feeling
							</p>
						</div>
					</div>

					{/* Mood Selector Pills */}
					<div className="flex flex-wrap gap-2">
						{QUICK_MOODS.map((mood) => {
							const isActive = selectedMood === mood.name
							return (
								<button
									key={mood.name}
									onClick={() => setSelectedMood(mood.name)}
									className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300"
									style={{
										backgroundColor: isActive ? currentMoodColor.accent : 'rgba(255,255,255,0.6)',
										color: isActive ? '#fff' : currentMoodColor.text,
										transform: isActive ? 'scale(1.05)' : 'scale(1)',
									}}
								>
									{mood.icon}
									{mood.label}
								</button>
							)
						})}
						<button
							onClick={() => refetch()}
							disabled={isFetching}
							className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 hover:bg-white/80"
							style={{
								backgroundColor: 'rgba(255,255,255,0.4)',
								color: currentMoodColor.text,
							}}
							title="Refresh recommendations"
						>
							<RefreshCw className={`w-4 h-4 ${isFetching ? 'animate-spin' : ''}`} />
						</button>
					</div>
				</div>

				{/* Atmosphere Suggestion */}
				<AnimatePresence mode="wait">
					{moodData?.atmosphereSuggestion && !isLoading && (
						<motion.div
							key={selectedMood + '-atmosphere'}
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: 'auto' }}
							exit={{ opacity: 0, height: 0 }}
							className="mb-6"
						>
							<div 
								className="flex items-start gap-3 p-4 rounded-lg"
								style={{ backgroundColor: 'rgba(255,255,255,0.5)' }}
							>
								<Coffee className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: currentMoodColor.accent }} />
								<p 
									className="text-sm italic"
									style={{ 
										color: currentMoodColor.text,
										fontFamily: designTokens.typography.fontFamily.serif
									}}
								>
									{moodData.atmosphereSuggestion}
								</p>
							</div>
						</motion.div>
					)}
				</AnimatePresence>

				{/* Book Grid */}
				{isLoading ? (
					<MoodPicksSkeleton />
				) : moodData?.recommendations && moodData.recommendations.length > 0 ? (
					<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
						{moodData.recommendations.slice(0, 6).map((book, index) => (
							<MoodBookCard 
								key={book.listingId} 
								book={book} 
								index={index}
								moodColor={currentMoodColor}
							/>
						))}
					</div>
				) : (
					<div 
						className="text-center py-12 rounded-lg"
						style={{ backgroundColor: 'rgba(255,255,255,0.5)' }}
					>
						<BookOpen className="w-12 h-12 mx-auto mb-4 opacity-40" style={{ color: currentMoodColor.accent }} />
						<p style={{ color: currentMoodColor.text }}>
							No recommendations for this mood yet. Try another!
						</p>
					</div>
				)}

				{/* Footer CTA */}
				{moodData?.recommendations && moodData.recommendations.length > 0 && (
					<div className="mt-6 text-center">
						<Link
							href={routes.search}
							className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 hover:scale-105"
							style={{
								backgroundColor: currentMoodColor.accent,
								color: '#fff',
							}}
						>
							Explore More {selectedMood.charAt(0).toUpperCase() + selectedMood.slice(1)} Reads
							<ChevronRight className="w-4 h-4" />
						</Link>
					</div>
				)}
			</div>
		</section>
	)
}

export default MoodPicks

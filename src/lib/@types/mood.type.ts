/**
 * Mood-Based Discovery Types
 * AI-powered reading mood recommendations
 */

/**
 * Available reading mood
 */
export interface ReadingMood {
	name: string
	emoji: string
	tagline: string
	description: string
}

/**
 * Request for mood-based discovery
 */
export interface MoodDiscoveryRequest {
	mood: string
	intensity?: 1 | 2 | 3 | 4 | 5
	timeCommitment?: 'quick-read' | 'weekend-read' | 'deep-dive'
	preferences?: string[]
	categoryIds?: number[]
	excludeCategoryIds?: number[]
	limit?: number
}

/**
 * Mood-curated book recommendation
 */
export interface MoodRecommendation {
	listingId: number
	title: string
	author: string
	coverUrl: string | null
	price: number
	condition: string
	matchScore: number // 0-100
	whyThisFits: string // AI explanation
	moodTags: string[]
}

/**
 * Related mood suggestion
 */
export interface RelatedMood {
	name: string
	emoji: string
	description: string
}

/**
 * Response from mood discovery
 */
export interface MoodDiscoveryResponse {
	mood: string
	moodDescription: string
	atmosphereSuggestion: string
	recommendations: MoodRecommendation[]
	relatedMoods: RelatedMood[]
}

/**
 * Mood category for UI grouping
 */
export type MoodCategory = 'emotional' | 'adventure' | 'intellectual' | 'cozy' | 'intense'

/**
 * Predefined mood presets for quick selection
 */
export const MOOD_PRESETS: Record<MoodCategory, ReadingMood[]> = {
	emotional: [
		{ name: 'romantic', emoji: '💕', tagline: 'Love in the air', description: 'relationships, chemistry, swoon-worthy' },
		{ name: 'emotional', emoji: '💔', tagline: 'Feel deeply', description: 'moving, character-driven, cathartic' },
		{ name: 'nostalgic', emoji: '📻', tagline: 'Time travel', description: 'classics, coming-of-age, simpler times' },
	],
	adventure: [
		{ name: 'adventurous', emoji: '🏔️', tagline: 'Ready for thrills', description: 'action-packed, fast-paced, exotic locales' },
		{ name: 'escapist', emoji: '✨', tagline: 'Another world', description: 'fantasy, immersive worlds, far from reality' },
		{ name: 'suspenseful', emoji: '🔍', tagline: 'Edge of seat', description: 'mysteries, twists, can\'t-put-down' },
	],
	intellectual: [
		{ name: 'intellectual', emoji: '🧠', tagline: 'Mind-expanding', description: 'thought-provoking, complex ideas, challenging' },
		{ name: 'philosophical', emoji: '🤔', tagline: 'Deep thoughts', description: 'existential, meaning of life, ethics' },
		{ name: 'focused', emoji: '🎯', tagline: 'Learn something', description: 'educational, practical, skill-building' },
	],
	cozy: [
		{ name: 'cozy', emoji: '☕', tagline: 'Warm and comforting', description: 'heartwarming, gentle pace, happy endings' },
		{ name: 'relaxed', emoji: '🌊', tagline: 'Wind down', description: 'easy reads, beach books, low stakes' },
		{ name: 'playful', emoji: '🎭', tagline: 'Light-hearted', description: 'witty, humorous, entertaining' },
	],
	intense: [
		{ name: 'dark', emoji: '🌙', tagline: 'Embrace shadows', description: 'gothic, horror, psychological' },
		{ name: 'intense', emoji: '🔥', tagline: 'All-in experience', description: 'gripping, complex, demanding' },
		{ name: 'inspiring', emoji: '🌟', tagline: 'Motivated', description: 'uplifting, transformative, empowering' },
	],
}

/**
 * All moods as flat array
 */
export const ALL_MOODS: ReadingMood[] = Object.values(MOOD_PRESETS).flat()

/**
 * Get mood by name
 */
export const getMoodByName = (name: string): ReadingMood | undefined => 
	ALL_MOODS.find(m => m.name === name.toLowerCase())

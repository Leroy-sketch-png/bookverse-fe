/**
 * User Reading Preferences Schema
 * 
 * Stored as JSON string in backend, parsed on frontend.
 * Used for personalized recommendations and AI-powered features.
 */

// Category preferences with interest level
export type CategoryPreference = {
	slug: string
	name: string
	interestLevel: 'love' | 'like' | 'neutral' | 'dislike'
}

// Reading habits for better recommendations
export type ReadingHabits = {
	pacePreference: 'quick-reads' | 'moderate' | 'long-form' | 'any'
	formatPreference: 'paperback' | 'hardcover' | 'any'
	conditionPreference: 'new-only' | 'like-new' | 'any-condition'
	budgetRange: 'budget' | 'mid-range' | 'premium' | 'any'
}

// Complete preferences object
export type UserPreferences = {
	version: number // Schema version for migrations
	categories: CategoryPreference[]
	readingHabits: ReadingHabits
	favoriteAuthors: string[] // Author names/IDs
	excludedCategories: string[] // Category slugs to never recommend
	onboardingCompleted: boolean
	lastUpdated: string // ISO date
	
	// Notification & Privacy settings (unified with SettingsTab)
	notifications?: NotificationSettings
	privacy?: PrivacySettings
}

// Notification settings (from SettingsTab)
export type NotificationSettings = {
	emailOrderUpdates: boolean
	emailOrderShipped: boolean
	emailOrderDelivered: boolean
	emailPromos: boolean
	emailNewsletter: boolean
	pushMessages: boolean
	pushPriceDrops: boolean
}

// Privacy settings (from SettingsTab)
export type PrivacySettings = {
	showWishlistPublic: boolean
	showOrderHistory: boolean
	allowSellerMessages: boolean
}

// Defaults for notification settings
export const DEFAULT_NOTIFICATIONS: NotificationSettings = {
	emailOrderUpdates: true,
	emailOrderShipped: true,
	emailOrderDelivered: true,
	emailPromos: false,
	emailNewsletter: false,
	pushMessages: true,
	pushPriceDrops: true,
}

// Defaults for privacy settings
export const DEFAULT_PRIVACY: PrivacySettings = {
	showWishlistPublic: false,
	showOrderHistory: false,
	allowSellerMessages: true,
}

// Default preferences for new users
export const DEFAULT_PREFERENCES: UserPreferences = {
	version: 2, // Bumped: now includes notifications/privacy
	categories: [],
	readingHabits: {
		pacePreference: 'any',
		formatPreference: 'any',
		conditionPreference: 'any-condition',
		budgetRange: 'any',
	},
	favoriteAuthors: [],
	excludedCategories: [],
	onboardingCompleted: false,
	lastUpdated: new Date().toISOString(),
	notifications: DEFAULT_NOTIFICATIONS,
	privacy: DEFAULT_PRIVACY,
}

// Helper to parse preferences from backend string
export function parsePreferences(json: string | null | undefined): UserPreferences {
	if (!json) return { ...DEFAULT_PREFERENCES }
	try {
		const parsed = JSON.parse(json) as UserPreferences
		// Migration: add missing fields from newer schema versions
		return {
			...DEFAULT_PREFERENCES,
			...parsed,
		}
	} catch {
		return { ...DEFAULT_PREFERENCES }
	}
}

// Helper to stringify preferences for backend
export function stringifyPreferences(prefs: UserPreferences): string {
	return JSON.stringify({
		...prefs,
		lastUpdated: new Date().toISOString(),
	})
}

// Onboarding question types
export type OnboardingQuestion = {
	id: string
	question: string
	type: 'single' | 'multiple' | 'scale'
	options: OnboardingOption[]
}

export type OnboardingOption = {
	value: string
	label: string
	emoji?: string
	description?: string
}

// The 5-question reading personality quiz
export const ONBOARDING_QUESTIONS: OnboardingQuestion[] = [
	{
		id: 'pace',
		question: "What's your reading style?",
		type: 'single',
		options: [
			{ value: 'quick-reads', label: 'Quick Reads', emoji: '⚡', description: 'Under 200 pages' },
			{ value: 'moderate', label: 'Moderate', emoji: '📖', description: '200-400 pages' },
			{ value: 'long-form', label: 'Epic Journeys', emoji: '📚', description: '400+ pages' },
			{ value: 'any', label: 'Depends on mood', emoji: '🎲', description: 'All lengths' },
		],
	},
	{
		id: 'genres',
		question: 'Which genres call to you? (Pick up to 5)',
		type: 'multiple',
		options: [
			{ value: 'fiction', label: 'Fiction', emoji: '✨' },
			{ value: 'mystery-thriller', label: 'Mystery & Thriller', emoji: '🔍' },
			{ value: 'science-fiction', label: 'Science Fiction', emoji: '🚀' },
			{ value: 'fantasy', label: 'Fantasy', emoji: '🐉' },
			{ value: 'romance', label: 'Romance', emoji: '💕' },
			{ value: 'non-fiction', label: 'Non-Fiction', emoji: '🎓' },
			{ value: 'self-help', label: 'Self-Help', emoji: '🌱' },
			{ value: 'biography', label: 'Biography', emoji: '👤' },
			{ value: 'history', label: 'History', emoji: '🏛️' },
			{ value: 'science', label: 'Science', emoji: '🔬' },
			{ value: 'business', label: 'Business', emoji: '💼' },
			{ value: 'poetry', label: 'Poetry', emoji: '🎭' },
		],
	},
	{
		id: 'budget',
		question: "What's your typical book budget?",
		type: 'single',
		options: [
			{ value: 'budget', label: 'Budget Hunter', emoji: '💰', description: 'Under $10' },
			{ value: 'mid-range', label: 'Value Seeker', emoji: '⚖️', description: '$10-25' },
			{ value: 'premium', label: 'Quality First', emoji: '💎', description: '$25+' },
			{ value: 'any', label: 'Flexible', emoji: '🤷', description: 'Depends on the book' },
		],
	},
	{
		id: 'condition',
		question: 'How do you feel about pre-loved books?',
		type: 'single',
		options: [
			{ value: 'new-only', label: 'New Only', emoji: '✨', description: 'Fresh from the press' },
			{ value: 'like-new', label: 'Like New OK', emoji: '👍', description: 'Minimal wear' },
			{ value: 'any-condition', label: 'Character Welcome', emoji: '📖', description: 'Well-loved is fine' },
		],
	},
	{
		id: 'discovery',
		question: 'How do you usually find your next read?',
		type: 'single',
		options: [
			{ value: 'recommendations', label: 'Recommendations', emoji: '👥', description: 'Friends & reviews' },
			{ value: 'bestsellers', label: 'Bestseller Lists', emoji: '📊', description: 'What\'s popular' },
			{ value: 'deep-cuts', label: 'Hidden Gems', emoji: '💎', description: 'Off the beaten path' },
			{ value: 'authors', label: 'Favorite Authors', emoji: '✍️', description: 'Loyal reader' },
		],
	},
]

/**
 * Bookverse Design Tokens
 * 
 * THE OPINION: We are an antique bookshop, not a fintech app.
 * 
 * Inspired by: Powell's Books, The Strand, classic libraries
 * Philosophy: Warm, literary, timeless. Not trendy SaaS.
 * 
 * ───────────────────────────────────────────────────────────────────────────
 * ECOSYSTEM QUICK REFERENCE
 * ───────────────────────────────────────────────────────────────────────────
 * 
 * TYPOGRAPHY:
 *   - Headings: Libre Baskerville (serif) — literary gravitas
 *   - Body: Source Sans 3 (sans) — readable, warm
 *   - CSS: h1-h4 auto-apply serif via globals.css base layer
 * 
 * GEOMETRY:
 *   - Buttons/Inputs: rounded-sm (4px) — crisp, not pillowy
 *   - Cards/Containers: rounded (6px) — subtle softness
 *   - Pills/Avatars ONLY: rounded-full
 *   - NEVER use rounded-xl, rounded-2xl, rounded-3xl
 * 
 * SHADOWS:
 *   - Cards: shadow-literary (warm charcoal)
 *   - Elevated/Modals: shadow-literary-lg
 *   - NEVER use default shadow-sm/md/lg (cold gray)
 * 
 * TRANSITIONS:
 *   - Hover/Focus: transition-literary (200ms ease-out)
 *   - Enter/Exit: transition-literary-slow (300ms ease-out)
 *   - Colors only: transition-literary-colors
 *   - NEVER use duration-500 (too slow)
 * 
 * FOCUS STATES:
 *   - All interactive elements: focus-visible:ring-burgundy/30
 *   - Or use: focus-literary utility class
 * 
 * COLORS:
 *   - Primary action: bg-burgundy text-white
 *   - Default action: bg-charcoal text-white
 *   - Secondary: bg-parchment text-charcoal
 *   - Ghost: hover:bg-parchment
 *   - Destructive: bg-error text-white
 *   - Text primary: text-charcoal
 *   - Text secondary: text-walnut
 *   - Text muted: text-stone
 *   - Borders: border-linen
 *   - Backgrounds: bg-ivory (page), bg-parchment (cards)
 * 
 * ───────────────────────────────────────────────────────────────────────────
 */

// ─────────────────────────────────────────────────────────────────────────────
// COLOR PALETTE
// ─────────────────────────────────────────────────────────────────────────────

export const colors = {
	// Primary — Deep library tones
	primary: {
		burgundy: '#722F37',      // Rich wine red — primary accent
		forest: '#2D4739',        // Deep forest green — secondary accent  
		navy: '#1E3A5F',          // Classic navy — tertiary
	},
	
	// Neutrals — Paper and wood
	neutral: {
		ivory: '#FEFCF6',         // Cream paper — primary background
		parchment: '#F5F0E6',     // Aged paper — card backgrounds
		linen: '#E8E2D6',         // Linen texture — borders
		stone: '#C4BAA8',         // Stone — muted text, dividers
		walnut: '#5C4A3D',        // Walnut wood — secondary text
		charcoal: '#2C2520',      // Near black — primary text
	},
	
	// Accents — Precious metals and inks
	accent: {
		gold: '#B8860B',          // Antique gold — highlights, badges
		copper: '#B87333',        // Copper — hover states
		ink: '#1A1A2E',           // Deep ink — headings
		sepia: '#704214',         // Sepia — vintage feel
	},
	
	// Semantic — For UI states
	semantic: {
		success: '#4A7C59',       // Muted green
		warning: '#C4A35A',       // Amber
		error: '#A63D40',         // Muted red
		info: '#4A6FA5',          // Muted blue
	},
} as const

// ─────────────────────────────────────────────────────────────────────────────
// TYPOGRAPHY
// ─────────────────────────────────────────────────────────────────────────────

export const typography = {
	// Font families
	fonts: {
		serif: '"Libre Baskerville", "Georgia", serif',      // Headings, literary
		sans: '"Inter", "system-ui", sans-serif',            // Body, UI
		mono: '"JetBrains Mono", "Consolas", monospace',     // Code, technical
	},
	
	// Font sizes (following traditional typographic scale)
	sizes: {
		xs: '0.75rem',      // 12px — captions
		sm: '0.875rem',     // 14px — secondary text
		base: '1rem',       // 16px — body
		lg: '1.125rem',     // 18px — lead text
		xl: '1.25rem',      // 20px — h4
		'2xl': '1.5rem',    // 24px — h3
		'3xl': '1.875rem',  // 30px — h2
		'4xl': '2.25rem',   // 36px — h1
		'5xl': '3rem',      // 48px — display
	},
	
	// Line heights
	leading: {
		tight: '1.25',
		normal: '1.5',
		relaxed: '1.75',
	},
	
	// Letter spacing
	tracking: {
		tight: '-0.025em',
		normal: '0',
		wide: '0.025em',
		wider: '0.05em',
	},
} as const

// ─────────────────────────────────────────────────────────────────────────────
// SPACING & LAYOUT
// ─────────────────────────────────────────────────────────────────────────────

export const spacing = {
	section: '4rem',      // 64px — between major sections
	card: '1.5rem',       // 24px — card padding
	element: '1rem',      // 16px — between elements
	tight: '0.5rem',      // 8px — compact spacing
}

// ─────────────────────────────────────────────────────────────────────────────
// SHADOWS & EFFECTS
// ─────────────────────────────────────────────────────────────────────────────

export const shadows = {
	// Soft, paper-like shadows — ALWAYS use these, never Tailwind defaults
	sm: '0 1px 2px rgba(44, 37, 32, 0.04)',
	md: '0 4px 6px rgba(44, 37, 32, 0.06), 0 2px 4px rgba(44, 37, 32, 0.04)',
	lg: '0 10px 15px rgba(44, 37, 32, 0.08), 0 4px 6px rgba(44, 37, 32, 0.04)',
	xl: '0 20px 25px rgba(44, 37, 32, 0.10), 0 10px 10px rgba(44, 37, 32, 0.04)',
	
	// Inset for depth
	inset: 'inset 0 1px 2px rgba(44, 37, 32, 0.06)',
	
	// CSS class equivalents (for documentation)
	// .shadow-literary-sm → shadows.sm
	// .shadow-literary    → shadows.md  
	// .shadow-literary-lg → shadows.lg
}

// ─────────────────────────────────────────────────────────────────────────────
// MOTION & TRANSITIONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * THE OPINION: Movement should feel like turning pages, not fireworks.
 * 
 * CSS Classes:
 * - .transition-literary        → 200ms ease-out (hover/focus — snappy)
 * - .transition-literary-colors → color transitions only (200ms)
 * - .transition-literary-slow   → 300ms ease-out (enter/exit animations)
 * 
 * NEVER use duration-500 (too slow). NEVER use ease-in (unnatural exit).
 */
export const motion = {
	// Duration scale
	duration: {
		instant: '0ms',       // No animation
		fast: '150ms',        // Micro-interactions (checkboxes, toggles)
		normal: '200ms',      // Hover/focus states — THE DEFAULT
		slow: '300ms',        // Enter/exit animations
	},
	
	// Easing functions
	easing: {
		default: 'ease-out',  // Natural deceleration — THE DEFAULT
		spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // Slight overshoot
	},
}

// ─────────────────────────────────────────────────────────────────────────────
// BORDERS & RADII
// ─────────────────────────────────────────────────────────────────────────────

export const borders = {
	// Crisp, not pillowy — THE OPINION
	radius: {
		sm: '0.25rem',    // 4px — buttons, inputs (rounded-sm)
		md: '0.375rem',   // 6px — cards, containers (rounded)
		lg: '0.5rem',     // 8px — modals, large cards
		full: '9999px',   // Pills, avatars ONLY
	},
	
	// Border colors
	color: {
		subtle: colors.neutral.linen,
		medium: colors.neutral.stone,
		strong: colors.neutral.walnut,
	},
}

// ─────────────────────────────────────────────────────────────────────────────
// CATEGORY VISUAL SYSTEM
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Instead of emojis, each category gets:
 * - A sophisticated color from our palette
 * - An icon key that maps to custom SVG illustrations
 * - A typographic treatment
 */
export const categoryVisuals: Record<string, { color: string; iconKey: string; accent: string }> = {
	// Fiction genres
	'fiction': { color: colors.primary.burgundy, iconKey: 'book-open', accent: colors.accent.gold },
	'literary-fiction': { color: colors.accent.ink, iconKey: 'quill', accent: colors.accent.sepia },
	'science-fiction': { color: colors.primary.navy, iconKey: 'stars', accent: colors.accent.copper },
	'fantasy': { color: colors.primary.forest, iconKey: 'castle', accent: colors.accent.gold },
	'mystery': { color: colors.accent.ink, iconKey: 'magnifier', accent: colors.primary.burgundy },
	'thriller': { color: '#1A1A2E', iconKey: 'dagger', accent: colors.semantic.error },
	'romance': { color: colors.primary.burgundy, iconKey: 'heart-book', accent: colors.accent.copper },
	'horror': { color: '#1A1A2E', iconKey: 'moon', accent: colors.neutral.stone },
	'historical-fiction': { color: colors.accent.sepia, iconKey: 'scroll', accent: colors.accent.gold },
	'adventure': { color: colors.primary.forest, iconKey: 'compass', accent: colors.accent.copper },
	'classics': { color: colors.accent.sepia, iconKey: 'laurel', accent: colors.accent.gold },
	
	// Non-fiction
	'non-fiction': { color: colors.primary.navy, iconKey: 'bookmark', accent: colors.accent.gold },
	'biography': { color: colors.neutral.walnut, iconKey: 'portrait', accent: colors.accent.sepia },
	'memoir': { color: colors.accent.sepia, iconKey: 'diary', accent: colors.accent.copper },
	'self-help': { color: colors.primary.forest, iconKey: 'sunrise', accent: colors.accent.gold },
	'business': { color: colors.primary.navy, iconKey: 'chart', accent: colors.accent.copper },
	'history': { color: colors.accent.sepia, iconKey: 'hourglass', accent: colors.accent.gold },
	'science': { color: colors.primary.navy, iconKey: 'atom', accent: colors.accent.copper },
	'philosophy': { color: colors.accent.ink, iconKey: 'owl', accent: colors.accent.gold },
	'psychology': { color: colors.primary.forest, iconKey: 'mind', accent: colors.primary.burgundy },
	
	// Technical
	'technology': { color: colors.primary.navy, iconKey: 'circuit', accent: colors.accent.copper },
	'programming': { color: colors.accent.ink, iconKey: 'code', accent: colors.primary.forest },
	'web-development': { color: colors.primary.forest, iconKey: 'globe', accent: colors.accent.copper },
	'data-science': { color: colors.primary.navy, iconKey: 'graph', accent: colors.accent.gold },
	
	// Lifestyle
	'cooking': { color: colors.accent.copper, iconKey: 'chef', accent: colors.primary.forest },
	'travel': { color: colors.primary.forest, iconKey: 'map', accent: colors.accent.gold },
	'art': { color: colors.primary.burgundy, iconKey: 'palette', accent: colors.accent.gold },
	
	// Children & YA
	'children': { color: colors.semantic.info, iconKey: 'teddy', accent: colors.accent.gold },
	'young-adult': { color: colors.primary.burgundy, iconKey: 'spark', accent: colors.accent.copper },
	
	// Default
	'default': { color: colors.neutral.walnut, iconKey: 'book', accent: colors.accent.gold },
}

/**
 * Get visual config for a category
 */
export const getCategoryVisual = (slug: string) => {
	return categoryVisuals[slug] || categoryVisuals['default']
}

// ─────────────────────────────────────────────────────────────────────────────
// MOOD VISUAL SYSTEM
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Moods as sophisticated reading atmospheres, not toy-ish emoji cards
 */
export const moodVisuals: Record<string, { 
	gradient: string
	iconKey: string
	atmosphere: string
}> = {
	'adventurous': {
		gradient: `linear-gradient(135deg, ${colors.primary.forest} 0%, ${colors.accent.copper} 100%)`,
		iconKey: 'compass',
		atmosphere: 'A crackling fire in a mountain lodge, maps spread across the table.',
	},
	'cozy': {
		gradient: `linear-gradient(135deg, ${colors.accent.copper} 0%, ${colors.accent.gold} 100%)`,
		iconKey: 'fireplace',
		atmosphere: 'Rain against the window, a worn armchair, and a cup of tea.',
	},
	'intellectual': {
		gradient: `linear-gradient(135deg, ${colors.primary.navy} 0%, ${colors.accent.ink} 100%)`,
		iconKey: 'owl',
		atmosphere: 'A library at midnight, the world distilled to thought.',
	},
	'romantic': {
		gradient: `linear-gradient(135deg, ${colors.primary.burgundy} 0%, ${colors.accent.copper} 100%)`,
		iconKey: 'rose',
		atmosphere: 'Candlelight, handwritten letters, and the ache of longing.',
	},
	'suspenseful': {
		gradient: `linear-gradient(135deg, ${colors.accent.ink} 0%, ${colors.primary.burgundy} 100%)`,
		iconKey: 'shadow',
		atmosphere: 'A single lamp in the dark, turning pages with held breath.',
	},
	'nostalgic': {
		gradient: `linear-gradient(135deg, ${colors.accent.sepia} 0%, ${colors.accent.gold} 100%)`,
		iconKey: 'vintage',
		atmosphere: 'Dusty shelves, sun-faded spines, the smell of old paper.',
	},
	'inspiring': {
		gradient: `linear-gradient(135deg, ${colors.primary.forest} 0%, ${colors.accent.gold} 100%)`,
		iconKey: 'sunrise',
		atmosphere: 'Morning light through tall windows, the world full of possibility.',
	},
	'dark': {
		gradient: `linear-gradient(135deg, ${colors.accent.ink} 0%, #000 100%)`,
		iconKey: 'moon',
		atmosphere: 'Shadows that move, secrets that whisper, beauty in the macabre.',
	},
}

export const getMoodVisual = (mood: string) => {
	return moodVisuals[mood] || moodVisuals['cozy']
}

// ─────────────────────────────────────────────────────────────────────────────
// AGGREGATE EXPORT — For convenience in components
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Flattened design tokens for easy component access.
 * Maps semantic names to actual values.
 */
export const designTokens = {
	colors: {
		// Primary palette (flattened for convenience)
		burgundy: colors.primary.burgundy,
		forest: colors.primary.forest,
		navy: colors.primary.navy,
		
		// Neutrals
		ivory: colors.neutral.ivory,
		parchment: colors.neutral.parchment,
		linen: colors.neutral.linen,
		stone: colors.neutral.stone,
		walnut: colors.neutral.walnut,
		charcoal: colors.neutral.charcoal,
		
		// Accents
		gold: colors.accent.gold,
		copper: colors.accent.copper,
		ink: colors.accent.ink,
		sepia: colors.accent.sepia,
		
		// Semantic text colors
		text: {
			primary: colors.neutral.charcoal,
			secondary: colors.neutral.walnut,
			muted: colors.neutral.stone,
			inverse: colors.neutral.ivory,
		},
		
		// Semantic border colors
		border: {
			light: colors.neutral.linen,
			medium: colors.neutral.stone,
			strong: colors.neutral.walnut,
		},
		
		// Semantic background colors
		background: {
			primary: colors.neutral.ivory,
			secondary: colors.neutral.parchment,
			accent: colors.primary.burgundy,
		},
		
		// Status colors
		success: colors.semantic.success,
		warning: colors.semantic.warning,
		error: colors.semantic.error,
		info: colors.semantic.info,
	},
	
	typography: {
		fontFamily: {
			serif: typography.fonts.serif,
			sans: typography.fonts.sans,
			mono: typography.fonts.mono,
		},
		fontSize: typography.sizes,
		lineHeight: typography.leading,
		letterSpacing: typography.tracking,
	},
	
	spacing,
	shadows,
	borders,
} as const

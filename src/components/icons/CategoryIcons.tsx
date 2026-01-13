'use client'

import { SVGProps } from 'react'

/**
 * Category Icons — Sophisticated line illustrations
 * 
 * Each icon is a carefully crafted SVG that evokes the literary essence
 * of its category. No emojis. No clip art. Art.
 */

interface IconProps extends SVGProps<SVGSVGElement> {
	size?: number
	strokeWidth?: number
}

const defaultProps = {
	size: 24,
	strokeWidth: 1.5,
	fill: 'none',
	stroke: 'currentColor',
	strokeLinecap: 'round' as const,
	strokeLinejoin: 'round' as const,
}

// ─────────────────────────────────────────────────────────────────────────────
// BOOK ICONS
// ─────────────────────────────────────────────────────────────────────────────

export const BookOpenIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
		<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
		<path d="M6 8h2" />
		<path d="M6 12h2" />
		<path d="M16 8h2" />
		<path d="M16 12h2" />
	</svg>
)

export const BookClosedIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
		<path d="M8 7h6" />
		<path d="M8 11h4" />
	</svg>
)

export const BookStackIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
		<path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
		<path d="M4 15h16" />
		<path d="M8 6h8" />
		<path d="M8 10h5" />
	</svg>
)

// ─────────────────────────────────────────────────────────────────────────────
// LITERARY ICONS
// ─────────────────────────────────────────────────────────────────────────────

export const QuillIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
		<path d="m15 5 4 4" />
		<path d="M2 22c3-1 6-4 8-8" />
	</svg>
)

export const ScrollIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4" />
		<path d="M19 17V5a2 2 0 0 0-2-2H4" />
		<path d="M10 9h8" />
		<path d="M10 13h6" />
	</svg>
)

export const LaurelIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M12 22V8" />
		<path d="M5 12c1.5-3 4-4 7-4" />
		<path d="M19 12c-1.5-3-4-4-7-4" />
		<path d="M5 8c1.5-2.5 4-3 7-3" />
		<path d="M19 8c-1.5-2.5-4-3-7-3" />
		<path d="M5 16c1.5-2 4-2.5 7-2.5" />
		<path d="M19 16c-1.5-2-4-2.5-7-2.5" />
	</svg>
)

// ─────────────────────────────────────────────────────────────────────────────
// GENRE ICONS
// ─────────────────────────────────────────────────────────────────────────────

export const CastleIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18" />
		<path d="M2 22h20" />
		<path d="M6 12h4" />
		<path d="M14 12h4" />
		<path d="M10 22v-5a2 2 0 0 1 2-2v0a2 2 0 0 1 2 2v5" />
		<path d="M10 6V4" />
		<path d="M14 6V4" />
	</svg>
)

export const MagnifierIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<circle cx="11" cy="11" r="8" />
		<path d="m21 21-4.35-4.35" />
		<path d="M11 8v6" />
		<path d="M8 11h6" />
	</svg>
)

export const HeartBookIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
		<path d="M12 8c-1-1-3-1-4 .5S8 12 12 15c4-3 5-4.5 4-6s-3-1.5-4-.5Z" />
	</svg>
)

export const MoonIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
		<path d="M19 3v4" />
		<path d="M21 5h-4" />
	</svg>
)

export const CompassIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<circle cx="12" cy="12" r="10" />
		<polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor" fillOpacity="0.15" />
		<path d="m16.24 7.76-6.36 6.36" />
		<path d="m7.76 16.24 6.36-6.36" />
	</svg>
)

export const StarsIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M12 2l2.09 6.26L21 9.27l-5.45 4.73L17.18 21 12 17.27 6.82 21l1.64-6.99L3 9.27l6.91-1.01L12 2z" />
		<circle cx="5" cy="5" r="1.5" />
		<circle cx="19" cy="18" r="1" />
	</svg>
)

// ─────────────────────────────────────────────────────────────────────────────
// NON-FICTION ICONS
// ─────────────────────────────────────────────────────────────────────────────

export const PortraitIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<rect x="3" y="3" width="18" height="18" rx="2" />
		<circle cx="12" cy="10" r="3" />
		<path d="M7 21v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2" />
	</svg>
)

export const HourglassIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M5 22h14" />
		<path d="M5 2h14" />
		<path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
		<path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
	</svg>
)

export const AtomIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<circle cx="12" cy="12" r="1.5" />
		<ellipse cx="12" cy="12" rx="10" ry="4" />
		<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
		<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
	</svg>
)

export const OwlIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<circle cx="12" cy="12" r="9" />
		<circle cx="9" cy="10" r="2" />
		<circle cx="15" cy="10" r="2" />
		<path d="M12 2v3" />
		<path d="M9 16c1.5 1 4.5 1 6 0" />
		<path d="M12 13v2" />
	</svg>
)

export const ChartIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M3 3v18h18" />
		<path d="m19 9-5 5-4-4-3 3" />
		<circle cx="19" cy="9" r="1.5" fill="currentColor" />
	</svg>
)

export const SunriseIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M12 2v4" />
		<path d="m4.93 4.93 2.83 2.83" />
		<path d="M2 12h4" />
		<path d="m4.93 19.07 2.83-2.83" />
		<path d="M12 18a6 6 0 0 0 0-12" />
		<path d="M22 12h-4" />
		<path d="m19.07 4.93-2.83 2.83" />
		<path d="M22 22H2" />
	</svg>
)

// ─────────────────────────────────────────────────────────────────────────────
// TECHNICAL ICONS
// ─────────────────────────────────────────────────────────────────────────────

export const CircuitIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<rect x="6" y="6" width="12" height="12" rx="2" />
		<path d="M6 12H2" />
		<path d="M22 12h-4" />
		<path d="M12 6V2" />
		<path d="M12 22v-4" />
		<circle cx="12" cy="12" r="2" />
	</svg>
)

export const CodeIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<polyline points="16 18 22 12 16 6" />
		<polyline points="8 6 2 12 8 18" />
		<path d="m14 4-4 16" />
	</svg>
)

export const GlobeIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<circle cx="12" cy="12" r="10" />
		<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
		<path d="M2 12h20" />
	</svg>
)

// ─────────────────────────────────────────────────────────────────────────────
// ATMOSPHERE ICONS (for mood-based discovery)
// ─────────────────────────────────────────────────────────────────────────────

export const FireplaceIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M3 22h18" />
		<path d="M3 18h18v4H3z" />
		<path d="M6 18v-4a6 6 0 0 1 12 0v4" />
		<path d="M12 14c-2 2-2 4 0 4s2-2 0-4" />
		<path d="M10 16c-1 1-1 2 0 2s1-1 0-2" />
		<path d="M14 16c1 1 1 2 0 2s-1-1 0-2" />
	</svg>
)

export const RoseIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M12 22V12" />
		<path d="M9 15c-3 0-5 2-5 5h16c0-3-2-5-5-5" />
		<path d="M12 2c-4 0-6 3-6 6 0 2 1 4 3 5 1-3 3-5 3-5s2 2 3 5c2-1 3-3 3-5 0-3-2-6-6-6Z" />
	</svg>
)

export const ShadowIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<path d="M12 3v6" />
		<path d="M18.5 13a6.5 6.5 0 1 1-13 0c0-3.5 2.5-6 6.5-6s6.5 2.5 6.5 6Z" />
		<path d="M12 22v-3" />
		<path d="M5 13H2" />
		<path d="M22 13h-3" />
	</svg>
)

export const VintageIcon = ({ size = 24, strokeWidth = 1.5, ...props }: IconProps) => (
	<svg width={size} height={size} viewBox="0 0 24 24" {...defaultProps} strokeWidth={strokeWidth} {...props}>
		<rect x="3" y="3" width="18" height="18" rx="2" />
		<path d="M3 9h18" />
		<path d="M9 3v6" />
		<circle cx="12" cy="15" r="2" />
		<path d="M12 13v-2" />
	</svg>
)

// ─────────────────────────────────────────────────────────────────────────────
// ICON MAP — Maps iconKey to component
// ─────────────────────────────────────────────────────────────────────────────

export const categoryIconMap: Record<string, React.FC<IconProps>> = {
	'book-open': BookOpenIcon,
	'book': BookClosedIcon,
	'book-stack': BookStackIcon,
	'quill': QuillIcon,
	'scroll': ScrollIcon,
	'laurel': LaurelIcon,
	'castle': CastleIcon,
	'magnifier': MagnifierIcon,
	'heart-book': HeartBookIcon,
	'moon': MoonIcon,
	'compass': CompassIcon,
	'stars': StarsIcon,
	'portrait': PortraitIcon,
	'hourglass': HourglassIcon,
	'atom': AtomIcon,
	'owl': OwlIcon,
	'chart': ChartIcon,
	'sunrise': SunriseIcon,
	'circuit': CircuitIcon,
	'code': CodeIcon,
	'globe': GlobeIcon,
	'fireplace': FireplaceIcon,
	'rose': RoseIcon,
	'shadow': ShadowIcon,
	'vintage': VintageIcon,
}

/**
 * Get icon component by key
 */
export const getCategoryIcon = (iconKey: string): React.FC<IconProps> => {
	return categoryIconMap[iconKey] || BookClosedIcon
}

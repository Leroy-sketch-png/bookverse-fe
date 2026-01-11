import { useCallback } from 'react'

/**
 * Hook to add keyboard shortcut support for form submission.
 * Default: Ctrl+Enter (Windows) / Cmd+Enter (Mac) triggers the callback.
 */
export function useFormShortcut(
	onSubmit: () => void,
	options?: {
		enabled?: boolean
		requireCtrl?: boolean // Default true
	}
) {
	const { enabled = true, requireCtrl = true } = options || {}

	const handleKeyDown = useCallback(
		(e: React.KeyboardEvent | KeyboardEvent) => {
			if (!enabled) return

			const isCtrlOrCmd = e.ctrlKey || e.metaKey
			const isEnter = e.key === 'Enter'

			// Ctrl/Cmd + Enter to submit
			if (requireCtrl ? isCtrlOrCmd && isEnter : isEnter) {
				// Don't trigger if inside a textarea (allow normal Enter behavior there)
				// But DO trigger on Ctrl+Enter even in textarea
				if (isCtrlOrCmd && isEnter) {
					e.preventDefault()
					onSubmit()
				}
			}
		},
		[enabled, onSubmit, requireCtrl]
	)

	return { handleKeyDown }
}

/**
 * Formats keyboard shortcut for display based on platform.
 */
export function formatShortcut(shortcut: string): string {
	const isMac = typeof navigator !== 'undefined' && navigator?.platform?.includes('Mac')
	
	return shortcut
		.replace(/Ctrl/gi, isMac ? '⌘' : 'Ctrl')
		.replace(/Alt/gi, isMac ? '⌥' : 'Alt')
		.replace(/Shift/gi, isMac ? '⇧' : 'Shift')
}

/**
 * Component to display keyboard shortcut hint.
 */
export function ShortcutHint({ shortcut }: { shortcut: string }) {
	return (
		<kbd className='inline-flex items-center px-2 py-0.5 text-xs font-medium text-muted-foreground bg-muted rounded border'>
			{formatShortcut(shortcut)}
		</kbd>
	)
}

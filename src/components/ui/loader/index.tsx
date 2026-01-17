'use client'
import { useScrollLock } from 'usehooks-ts'
import styles from './loader.module.css'

/**
 * Full-screen loading overlay.
 * Uses z-50 to match shadcn's Dialog/Sheet z-index scale.
 * Never use arbitrary z-[99999] — that's lazy and causes stacking chaos.
 */
export default function Loader() {
	useScrollLock()
	return (
		<div className='fixed inset-0 bg-black/40 flex items-center justify-center z-50'>
			<div className={styles.loader}></div>
		</div>
	)
}

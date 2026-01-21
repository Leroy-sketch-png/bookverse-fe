import { redirect } from 'next/navigation'

/**
 * /books route redirects to search page.
 * 
 * Users can browse all books via the search page with filters.
 * This redirect exists because:
 * 1. Error pages link here as fallback
 * 2. Better UX than a 404
 */
export default function BooksPage() {
	redirect('/home/dashboard/search')
}

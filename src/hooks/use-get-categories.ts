'use client'

import { useEffect, useState } from 'react'
import { Category } from '@/lib/@types'
import { getCategories } from '@/services/categories'

export const useCategories = () => {
	const [categories, setCategories] = useState<Category[]>([])
	const [loading, setLoading] = useState<boolean>(true)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		const fetchCategories = async () => {
			try {
				setLoading(true)
				const res = await getCategories()
				setCategories(res)
			} catch (err) {
				setError('Failed to fetch categories')
			} finally {
				setLoading(false)
			}
		}

		fetchCategories()
	}, [])

	return {
		categories,
		loading,
		error,
	}
}

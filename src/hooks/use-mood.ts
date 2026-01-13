'use client'

import { useQuery } from '@tanstack/react-query'
import { getAvailableMoods, discoverByMood, discoverQuick } from '@/services/mood'
import { MoodDiscoveryRequest } from '@/lib/@types'

export const useAvailableMoods = () => {
	return useQuery({
		queryKey: ['moods', 'available'],
		queryFn: getAvailableMoods,
		staleTime: 1000 * 60 * 60,
	})
}

export const useMoodDiscovery = (req: MoodDiscoveryRequest) => {
	return useQuery({
		queryKey: ['moods', req.mood, req.categoryIds, req.preferences],
		queryFn: () => discoverByMood(req),
		enabled: !!req.mood,
		staleTime: 1000 * 60 * 10,
	})
}

export const useQuickMood = (mood: string, limit = 6) => {
	return useQuery({
		queryKey: ['moods', mood, 'quick', limit],
		queryFn: () => discoverQuick(mood, limit),
		enabled: !!mood,
		staleTime: 1000 * 60 * 5,
	})
}

/**
 * Mood Service — AI-powered mood-based book discovery
 * 
 * Uses dedicated aiApi instance with 45-second timeout for LLM calls.
 */
import { aiApi } from '@/lib/axios'
import { apiEndpoints } from '@/configs/apis'
import { ApiResponse } from '@/lib/@types'
import { MoodDiscoveryRequest, MoodDiscoveryResponse, ReadingMood } from '@/lib/@types'

export const getAvailableMoods = async (): Promise<ReadingMood[]> => {
	const res = await aiApi.get<ApiResponse<ReadingMood[]>>(apiEndpoints.ai.moods)
	return res.data.result
}

export const discoverByMood = async (req: MoodDiscoveryRequest): Promise<MoodDiscoveryResponse> => {
	const res = await aiApi.post<ApiResponse<MoodDiscoveryResponse>>(apiEndpoints.ai.discover, req)
	return res.data.result
}

export const discoverQuick = async (mood: string, limit = 6): Promise<MoodDiscoveryResponse> => {
	const res = await aiApi.get<ApiResponse<MoodDiscoveryResponse>>(apiEndpoints.ai.discoverQuick(mood, limit))
	return res.data.result
}

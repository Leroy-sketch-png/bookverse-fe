import { api } from '@/lib/axios'
import { apiEndpoints } from '@/configs/apis'
import { ApiResponse } from '@/lib/@types'
import { MoodDiscoveryRequest, MoodDiscoveryResponse, ReadingMood } from '@/lib/@types'

export const getAvailableMoods = async (): Promise<ReadingMood[]> => {
	const res = await api.get<ApiResponse<ReadingMood[]>>(apiEndpoints.ai.moods)
	return res.data.result
}

export const discoverByMood = async (req: MoodDiscoveryRequest): Promise<MoodDiscoveryResponse> => {
	const res = await api.post<ApiResponse<MoodDiscoveryResponse>>(apiEndpoints.ai.discover, req)
	return res.data.result
}

export const discoverQuick = async (mood: string, limit = 6): Promise<MoodDiscoveryResponse> => {
	const res = await api.get<ApiResponse<MoodDiscoveryResponse>>(apiEndpoints.ai.discoverQuick(mood, limit))
	return res.data.result
}

import queryKeys from '@/configs/query-keys'
import { GetMeResponse } from '@/lib/@types'
import { getMe } from '@/services'
import { useQuery } from '@tanstack/react-query'

export const useGetMe = (enabled: boolean) => {
	return useQuery<GetMeResponse>({
		queryKey: queryKeys.me,
		queryFn: getMe,
		refetchOnMount: true,
		refetchOnWindowFocus: false,
		enabled,
	})
}

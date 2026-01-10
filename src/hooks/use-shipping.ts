import { useQuery } from '@tanstack/react-query'
import {
    calculateShippingFee,
    getAvailableServices,
    getDistricts,
    getProvinces,
    getWards,
    trackShipment,
} from '@/services/shipping'
import { queryKeys } from '@/configs/query-keys'

// ============================================================================
// Shipping Rate Hooks
// ============================================================================

/**
 * Calculate shipping fee for a destination
 */
export function useShippingFee(params: {
    toDistrictId: number | null
    toWardCode: string | null
    weightInGrams?: number
    quantity?: number
}) {
    return useQuery({
        queryKey: ['shipping', 'fee', params],
        queryFn: () =>
            calculateShippingFee({
                toDistrictId: params.toDistrictId!,
                toWardCode: params.toWardCode!,
                weightInGrams: params.weightInGrams,
                quantity: params.quantity,
            }),
        enabled: !!params.toDistrictId && !!params.toWardCode,
        staleTime: 5 * 60 * 1000, // 5 minutes - rates don't change often
    })
}

/**
 * Get available shipping services for a destination
 */
export function useShippingServices(params: {
    toDistrictId: number | null
    toWardCode: string | null
}) {
    return useQuery({
        queryKey: ['shipping', 'services', params],
        queryFn: () =>
            getAvailableServices({
                toDistrictId: params.toDistrictId!,
                toWardCode: params.toWardCode!,
            }),
        enabled: !!params.toDistrictId && !!params.toWardCode,
        staleTime: 5 * 60 * 1000,
    })
}

/**
 * Track a shipment
 */
export function useShipmentTracking(trackingNumber: string | null) {
    return useQuery({
        queryKey: ['shipping', 'tracking', trackingNumber],
        queryFn: () => trackShipment(trackingNumber!),
        enabled: !!trackingNumber,
        refetchInterval: 60 * 1000, // Refetch every minute for active tracking
    })
}

// ============================================================================
// Address Picker Hooks (for GHN Vietnam addresses)
// ============================================================================

/**
 * Get list of provinces
 */
export function useProvinces() {
    return useQuery({
        queryKey: queryKeys.shipping.provinces(),
        queryFn: getProvinces,
        staleTime: 24 * 60 * 60 * 1000, // 24 hours - provinces rarely change
    })
}

/**
 * Get districts by province
 */
export function useDistricts(provinceId: number | null) {
    return useQuery({
        queryKey: queryKeys.shipping.districts(provinceId ?? 0),
        queryFn: () => getDistricts(provinceId!),
        enabled: !!provinceId,
        staleTime: 24 * 60 * 60 * 1000,
    })
}

/**
 * Get wards by district
 */
export function useWards(districtId: number | null) {
    return useQuery({
        queryKey: queryKeys.shipping.wards(districtId ?? 0),
        queryFn: () => getWards(districtId!),
        enabled: !!districtId,
        staleTime: 24 * 60 * 60 * 1000,
    })
}

import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type { ApiResponse } from '@/lib/@types/common.type'

// ============================================================================
// Types
// ============================================================================

export type ShippingRateResponse = {
    serviceName: string
    serviceId: number
    fee: number
    deliveryTime: string
    available: boolean
    errorMessage?: string
}

export type ShippingProvince = {
    ProvinceID: number
    ProvinceName: string
    CountryID: number
    Code: string
}

export type ShippingDistrict = {
    DistrictID: number
    ProvinceID: number
    DistrictName: string
    Code: string
}

export type ShippingWard = {
    WardCode: string
    DistrictID: number
    WardName: string
}

export type ShippingTrackingStatus = {
    status: string
    time: string
    location: string
}

// ============================================================================
// Services
// ============================================================================

/**
 * Calculate shipping fee for a destination
 */
export async function calculateShippingFee(params: {
    toDistrictId: number
    toWardCode: string
    weightInGrams?: number
    quantity?: number
}): Promise<ShippingRateResponse> {
    const searchParams = new URLSearchParams({
        toDistrictId: params.toDistrictId.toString(),
        toWardCode: params.toWardCode,
        ...(params.weightInGrams && { weightInGrams: params.weightInGrams.toString() }),
        ...(params.quantity && { quantity: params.quantity.toString() }),
    })
    
    const { data } = await api.get<ApiResponse<ShippingRateResponse>>(
        `${apiEndpoints.shipping.calculate}?${searchParams}`
    )
    return data.result
}

/**
 * Get available shipping services for a destination
 */
export async function getAvailableServices(params: {
    toDistrictId: number
    toWardCode: string
}): Promise<ShippingRateResponse[]> {
    const searchParams = new URLSearchParams({
        toDistrictId: params.toDistrictId.toString(),
        toWardCode: params.toWardCode,
    })
    
    const { data } = await api.get<ApiResponse<ShippingRateResponse[]>>(
        `${apiEndpoints.shipping.services}?${searchParams}`
    )
    return data.result
}

/**
 * Track a shipment by tracking number
 */
export async function trackShipment(trackingNumber: string): Promise<Record<string, unknown>> {
    const { data } = await api.get<ApiResponse<Record<string, unknown>>>(
        apiEndpoints.shipping.track(trackingNumber)
    )
    return data.result
}

/**
 * Get list of provinces (for address picker)
 */
export async function getProvinces(): Promise<ShippingProvince[]> {
    const { data } = await api.get<ApiResponse<ShippingProvince[]>>(
        apiEndpoints.shipping.provinces
    )
    return data.result
}

/**
 * Get districts by province ID
 */
export async function getDistricts(provinceId: number): Promise<ShippingDistrict[]> {
    const { data } = await api.get<ApiResponse<ShippingDistrict[]>>(
        apiEndpoints.shipping.districts(provinceId)
    )
    return data.result
}

/**
 * Get wards by district ID
 */
export async function getWards(districtId: number): Promise<ShippingWard[]> {
    const { data } = await api.get<ApiResponse<ShippingWard[]>>(
        apiEndpoints.shipping.wards(districtId)
    )
    return data.result
}

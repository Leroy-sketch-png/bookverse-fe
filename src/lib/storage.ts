/**
 * Storage Service - Centralized localStorage abstraction
 * 
 * Benefits:
 * - Single source of truth for storage keys
 * - Type-safe getters/setters
 * - Error handling for quota exceeded / private browsing
 * - SSR-safe (checks for window)
 */

// All storage keys in one place - no more magic strings
export const STORAGE_KEYS = {
    ACCESS_TOKEN: 'accessToken',
    REFRESH_TOKEN: 'refreshToken',
    USER_ID: 'userId',
    LISTING_DRAFT: 'listing-draft',
    HAS_SEEN_WELCOME: 'hasSeenWelcome',
    DASHBOARD_VISIT: 'dashboard_visit',
    OTP_COUNTDOWN: 'otp_countdown',
    THEME: 'theme',
} as const

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS]

/**
 * Check if we're in a browser environment
 */
const isBrowser = (): boolean => {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

/**
 * Safely get an item from localStorage
 * Returns null if not found, not in browser, or storage is unavailable
 */
export function getStorageItem(key: StorageKey): string | null {
    if (!isBrowser()) return null
    
    try {
        return localStorage.getItem(key)
    } catch (error) {
        // Private browsing mode or storage disabled
        console.warn(`Failed to read from localStorage: ${key}`, error)
        return null
    }
}

/**
 * Safely set an item in localStorage
 * Returns false if storage is unavailable or quota exceeded
 */
export function setStorageItem(key: StorageKey, value: string): boolean {
    if (!isBrowser()) return false
    
    try {
        localStorage.setItem(key, value)
        return true
    } catch (error) {
        // Quota exceeded or storage disabled
        console.warn(`Failed to write to localStorage: ${key}`, error)
        return false
    }
}

/**
 * Safely remove an item from localStorage
 */
export function removeStorageItem(key: StorageKey): boolean {
    if (!isBrowser()) return false
    
    try {
        localStorage.removeItem(key)
        return true
    } catch (error) {
        console.warn(`Failed to remove from localStorage: ${key}`, error)
        return false
    }
}

/**
 * Clear all Bookverse-related items from storage
 */
export function clearAuthStorage(): void {
    removeStorageItem(STORAGE_KEYS.ACCESS_TOKEN)
    removeStorageItem(STORAGE_KEYS.REFRESH_TOKEN)
    removeStorageItem(STORAGE_KEYS.USER_ID)
}

// Typed convenience getters
export const storage = {
    getAccessToken: () => getStorageItem(STORAGE_KEYS.ACCESS_TOKEN),
    setAccessToken: (token: string) => setStorageItem(STORAGE_KEYS.ACCESS_TOKEN, token),
    removeAccessToken: () => removeStorageItem(STORAGE_KEYS.ACCESS_TOKEN),
    
    getRefreshToken: () => getStorageItem(STORAGE_KEYS.REFRESH_TOKEN),
    setRefreshToken: (token: string) => setStorageItem(STORAGE_KEYS.REFRESH_TOKEN, token),
    removeRefreshToken: () => removeStorageItem(STORAGE_KEYS.REFRESH_TOKEN),
    
    getUserId: () => getStorageItem(STORAGE_KEYS.USER_ID),
    setUserId: (id: string) => setStorageItem(STORAGE_KEYS.USER_ID, id),
    removeUserId: () => removeStorageItem(STORAGE_KEYS.USER_ID),
    
    getListingDraft: () => {
        const draft = getStorageItem(STORAGE_KEYS.LISTING_DRAFT)
        if (!draft) return null
        try {
            return JSON.parse(draft)
        } catch {
            return null
        }
    },
    setListingDraft: (draft: unknown) => setStorageItem(STORAGE_KEYS.LISTING_DRAFT, JSON.stringify(draft)),
    removeListingDraft: () => removeStorageItem(STORAGE_KEYS.LISTING_DRAFT),
    
    clearAuth: clearAuthStorage,
}

export default storage

'use client'

import { useEffect, useState } from 'react'

export function MSWProvider({ children }: { children: React.ReactNode }) {
    const [mockingEnabled, setMockingEnabled] = useState(false)

    useEffect(() => {
        const initMocks = async () => {
            if (process.env.NEXT_PUBLIC_API_MOCKING === 'enabled') {
                const { initMocks } = await import('@/mocks')
                await initMocks()
                console.log('🔥 MSW mocking enabled - all API calls will be intercepted')
                setMockingEnabled(true)
            } else {
                setMockingEnabled(true)
            }
        }

        initMocks()
    }, [])

    if (!mockingEnabled) {
        return null
    }

    return <>{children}</>
}

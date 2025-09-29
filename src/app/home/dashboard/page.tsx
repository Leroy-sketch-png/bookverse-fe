'use client'
import { useUserStore } from '@/store'
import React from 'react'

const HomePage = () => {
	const { user } = useUserStore()
	return <div>{JSON.stringify(user)}</div>
}

export default HomePage

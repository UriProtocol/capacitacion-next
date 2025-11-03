'use client'
import { useAuth } from '@/hooks/auth'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

export default function AuthLayout({ children }: { children: React.ReactNode }) {

    const { user, isLoading } = useAuth()

    const router = useRouter()

    useEffect(() => {

        if (!isLoading && user) {
            router.replace('/dashboard')
        }

    }, [user, isLoading])


    return (
        <div className="flex items-center justify-center h-screen">
            {children}
        </div>
    )
}

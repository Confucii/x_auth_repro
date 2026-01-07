'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'

function ErrorDetails() {
    const searchParams = useSearchParams()
    const code = searchParams.get('code')
    const error = searchParams.get('error')

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Auth Code Error</h1>
            
            <div className="space-y-4 bg-zinc-100 dark:bg-zinc-900 p-4 rounded-lg">
                <div>
                    <span className="font-semibold">Code for session exchange:</span>
                    <pre className="mt-1 p-2 bg-zinc-200 dark:bg-zinc-800 rounded overflow-x-auto">
                        {code ?? 'null'}
                    </pre>
                </div>
                <div>
                    <span className="font-semibold">Error:</span>
                    <pre className="mt-1 p-2 bg-zinc-200 dark:bg-zinc-800 rounded overflow-x-auto text-red-600">
                        {error ?? 'No error message'}
                    </pre>
                </div>
            </div>
            <Link 
                href="/" 
                className="mt-6 inline-block px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded-full hover:opacity-80 transition-opacity"
            >
                ← Back to Home
            </Link>
        </div>
    )
}

export default function AuthCodeErrorPage() {
    return (
        <Suspense fallback={<div className="p-8">Loading...</div>}>
            <ErrorDetails />
        </Suspense>
    )
}   
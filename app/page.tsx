'use client'

import { User } from '@supabase/supabase-js'
import { supabase, supabaseBrowserClient, supabasePKCE } from './lib/supabase'
import { useEffect, useState } from 'react'

export default function Home() {
  const [jsUser, setJsUser] = useState<User | null>(null)
  const [ssrUser, setSsrUser] = useState<User | null>(null)
  const signInWithXJsLib = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'x',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (error) {
      console.error('Error signing in with X:', error)
    }
  }
  const signInWithXSSRLib = async () => {
    const { error } = await supabaseBrowserClient.auth.signInWithOAuth({
      provider: 'x',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (error) {
      console.error('Error signing in with X:', error)
    }
  }

  const signInWithXJsLibPKCE = async () => {
    const { error } = await supabasePKCE.auth.signInWithOAuth({
      provider: 'x',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (error) {
      console.error('Error signing in with X:', error)
    }
  }

  const signInWithXJsLibNoRedirectTo = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'x'
    })

    if (error) {
      console.error('Error signing in with X:', error)
    }
  }
  const signInWithXSSRLibNoRedirectTo = async () => {
    const { error } = await supabaseBrowserClient.auth.signInWithOAuth({
      provider: 'x'
    })

    if (error) {
      console.error('Error signing in with X:', error)
    }
  }

  const signOut = async () => {
    // Sign out from both clients to clear both localStorage and cookies
    await Promise.all([
      supabase.auth.signOut(),
      supabaseBrowserClient.auth.signOut()
    ])
  }

  useEffect(() => {
    // JS lib subscription (localStorage)
    const {
      data: { subscription: jsSub },
    } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Auth event (JS):', event, session?.user?.email)
      setJsUser(session?.user ?? null)
    })

    // SSR lib subscription (cookies)
    const {
      data: { subscription: ssrSub },
    } = supabaseBrowserClient.auth.onAuthStateChange((event, session) => {
      console.log('Auth event (SSR):', event, session?.user?.email)
      setSsrUser(session?.user ?? null)
    })

    return () => {
      jsSub.unsubscribe()
      ssrSub.unsubscribe()
    }
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="flex flex-col items-center gap-8">
        <h1 className="text-2xl font-semibold text-black dark:text-white">
          X Auth Bug Repro
        </h1>
        <div className="text-sm space-y-1 p-4 bg-zinc-200 dark:bg-zinc-800 rounded-lg w-full max-w-md">
          {jsUser ? <p>Signed in as {jsUser.email}</p>: ssrUser ? <p>Signed in as {ssrUser.email}</p> : <p>Not signed in</p>}
        </div>
        <button
          onClick={signInWithXJsLib}
          className="flex h-12 items-center gap-3 rounded-full bg-black px-6 text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Sign in with X (JS lib)
        </button>
        <button
          onClick={signInWithXSSRLib}
          className="flex h-12 items-center gap-3 rounded-full bg-black px-6 text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Sign in with X (SSR lib)
        </button>
        <button
          onClick={signInWithXJsLibPKCE}
          className="flex h-12 items-center gap-3 rounded-full bg-black px-6 text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Sign in with X (JS lib) PKCE
        </button>
        <button
          onClick={signInWithXJsLibNoRedirectTo}
          className="flex h-12 items-center gap-3 rounded-full bg-black px-6 text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Sign in with X (JS lib) No redirectTo
        </button>
        <button
          onClick={signInWithXSSRLibNoRedirectTo}
          className="flex h-12 items-center gap-3 rounded-full bg-black px-6 text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Sign in with X (SSR lib) No redirectTo
        </button>
        {(jsUser || ssrUser) && (
          <button
            onClick={signOut}
            className="flex h-12 items-center gap-3 rounded-full bg-red-600 px-6 text-white transition-colors hover:bg-red-700"
          >
            Sign out
          </button>
        )}
      </main>
    </div>
  )
}

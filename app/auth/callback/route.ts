import { NextResponse } from 'next/server'

import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

const supabaseServerClient = async ()  => {
    const supabaseUrl = process.env.SUPABASE_URL
      const supabaseAnonKey = process.env.SUPABASE_PUBLISHABLE_KEY
  
      if (!supabaseUrl || !supabaseAnonKey) {
          throw Error(`Unable to get env variable ${!supabaseUrl ? 'SUPABASE_URL' : 'SUPABASE_PUBLISHABLE_KEY'} for Supabase setup`)
      }
  
      const cookieStore = await cookies()
  
      return createServerClient(
          supabaseUrl,
          supabaseAnonKey,
          {
              cookies: {
                  getAll() {
                      return cookieStore.getAll()
                  },
                  setAll(cookiesToSet) {
                      try {
                          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
                      } catch {
                          // The `setAll` method was called from a Server Component.
                          // This can be ignored if you have middleware refreshing
                          // user sessions.
                      }
                  },
              },
          }
      )
    }

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    // if "next" is in param, use it as the redirect URL
    let next = searchParams.get('next') ?? '/'

    if (!next.startsWith('/')) {
        // if "next" is not a relative URL, use the default
        next = '/'
    }

    let error: { message: string } | null = null

    if (code) {
        const supabase = await supabaseServerClient()
        const result = await supabase.auth.exchangeCodeForSession(code)
        error = result.error
        if (!error) {
            const forwardedHost = request.headers.get('x-forwarded-host') // original origin before load balancer
            const isLocalEnv = process.env.NODE_ENV === 'development'
            if (isLocalEnv) {
                // we can be sure that there is no load balancer in between, so no need to watch for X-Forwarded-Host
                return NextResponse.redirect(`${origin}${next}`)
            } else if (forwardedHost) {
                return NextResponse.redirect(`https://${forwardedHost}${next}`)
            } else {
                return NextResponse.redirect(`${origin}${next}`)
            }
        }
    }

    // return the user to an error page with instructions
    const errorParams = new URLSearchParams()
    errorParams.set('code', code ?? 'null')
    errorParams.set('error', error?.message ?? 'No error message')
    return NextResponse.redirect(`${origin}/auth/auth-code-error?${errorParams.toString()}`)
}
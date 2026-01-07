# X (Twitter) Auth Bug Reproduction

This repo demonstrates an issue with Supabase X (Twitter) OAuth authentication.

## Prerequisites

- Node.js 18+
- A Supabase project with X OAuth provider configured

## Environment Setup

1. Update `next.config.ts` with your Supabase credentials:

```ts
const nextConfig: NextConfig = {
  output: 'standalone',
  env: {
    SUPABASE_URL: 'https://your-project.supabase.co',
    SUPABASE_PUBLISHABLE_KEY: 'your-anon-key'
  }
};
```

| Variable | Description |
|----------|-------------|
| `SUPABASE_URL` | Your Supabase project URL (found in Project Settings → API) |
| `SUPABASE_PUBLISHABLE_KEY` | Your Supabase anon/public key (found in Project Settings → API) |

## Supabase Configuration

1. Go to your Supabase dashboard → **Authentication** → **Providers**
2. Enable **X (Twitter)** provider
3. Add your X API credentials (API ClientID and API ClientSecret)
4. Set the callback URL in X Developer Portal to:
   ```
   https://your-project.supabase.co/auth/v1/callback
   ```
5. In Supabase, add your app's URL to **Redirect URLs**:
   ```
   http://localhost:3000/auth/callback
   ```

## Running the Repro

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and try the sign-in buttons.

## Sign-in Buttons

| Button | Library | Error |
|--------|---------|---------|
| **Sign in with X (JS lib)** | `@supabase/supabase-js` | NO CODE FOR SESSION EXCHANGE
| **Sign in with X (SSR lib)** | `@supabase/ssr` | PKCE IS NOT SUPPORTED BY X? INITIAL REPORTED ISSUE 
| **Sign in with X (JS lib) PKCE** | `@supabase/supabase-js` - pkce | SAME ISSUE AS WITH SSR
| **Sign in with X (JS lib) No redirectTo** | `@supabase/supabase-js` | WORKS BUT NO REDIRECT
| **Sign in with X (SSR lib) No redirectTo** | `@supabase/ssr` | WORKS BUT NO REDIRECT

### Client Configurations

```typescript
// JS lib - implicit flow (default)
const supabase = createClient(url, key)

// JS lib with PKCE - explicit PKCE flow
const supabasePKCE = createClient(url, key, { auth: { flowType: 'pkce' } })

// SSR lib - PKCE flow (default)
const supabaseBrowserClient = createBrowserClient(url, key)
```

## Expected vs Actual Behavior

**Expected:** User is redirected to X for authentication, then back to the app.

**Actual:** 
When redirectTo parameter is passed to signInWithOAuth.
- With JS library, the credentials are not being passed in properly, there is no code for session exchange with Supabase.
- With SSR library, the X doesn't like the fact that the PKCE parameter is passed.

If you use the PKCE flow (SSR lib or JS lib PKCE) and specify a `redirectTo` parameter, you get an error response from X (Twitter) that looks like:

```json
{
  "error": "invalid_request",
  "error_description": "Redirect is requested.",
  "redirect_uri": "https://lrdewyqzapfmcpbdxfpb.supabase.co/auth/v1/callback?error=invalid_request&state="
}
```

## Project Structure

- `app/page.tsx` - Main page with X sign-in button
- `app/auth/callback/route.ts` - OAuth callback handler
- `app/auth/auth-code-error/page.tsx` - Error page showing debug info
- `app/lib/supabase.ts` - Supabase client

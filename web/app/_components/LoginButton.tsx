'use client'

import { createClient } from '@/utils/supabase/client'
import { LogIn } from 'lucide-react'

export default function LoginButton() {
  const handleLogin = async () => {
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    })
  }

  return (
    <button
      onClick={handleLogin}
      className="flex items-center gap-2 px-6 py-3 text-sm font-medium text-black bg-white rounded-lg hover:bg-gray-200 transition-colors shadow-lg shadow-white/10"
    >
      <LogIn className="w-5 h-5" />
      Sign in with Google
    </button>
  )
}

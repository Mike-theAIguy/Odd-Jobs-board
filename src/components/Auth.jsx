import React, { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { Button } from './ui/button'
import { Input } from './ui/input'

export default function AuthPanel({ onAuthed }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState('signin')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleAuth(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
      }
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      onAuthed?.()
    } catch (err) {
      setError(err.message || 'Authentication error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-sm mx-auto">
      <form onSubmit={handleAuth} className="space-y-3">
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" required />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <Input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" required />
        </div>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Please wait…' : (mode==='signup' ? 'Create account & Sign in' : 'Sign in')}</Button>
      </form>
      <div className="mt-3 text-center text-sm">
        {mode==='signin' ? (
          <button className="underline" onClick={()=>setMode('signup')}>Create an account</button>
        ) : (
          <button className="underline" onClick={()=>setMode('signin')}>I already have an account</button>
        )}
      </div>
    </div>
  )
}
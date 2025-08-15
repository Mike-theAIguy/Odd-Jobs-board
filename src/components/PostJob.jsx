import React, { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { Button } from './ui/button'
import { Input, Textarea } from './ui/input'

export default function PostJob({ onPosted }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Please sign in first.')
      const { error } = await supabase.from('jobs').insert({
        title, description, user_id: user.id
      })
      if (error) throw error
      setTitle(''); setDescription('')
      onPosted?.()
    } catch (err) {
      setError(err.message || 'Failed to post job')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="text-sm font-medium">Title</label>
        <Input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Assemble IKEA bookshelf" required />
      </div>
      <div>
        <label className="text-sm font-medium">Description</label>
        <Textarea rows={4} value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="What needs doing? When? Pay?" required />
      </div>
      {error && <div className="text-sm text-red-600">{error}</div>}
      <Button type="submit" disabled={loading}>{loading ? 'Posting…' : 'Post Job'}</Button>
    </form>
  )
}
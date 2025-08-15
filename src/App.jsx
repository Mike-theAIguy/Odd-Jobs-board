import React, { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'
import AuthPanel from './components/Auth'
import PostJob from './components/PostJob'
import JobList from './components/JobList'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'

export default function App() {
  const [session, setSession] = useState(null)
  const [jobs, setJobs] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  async function loadJobs() {
    setLoading(true)
  }

  async function fetchJobs() {
    setLoading(true)
    let query = supabase.from('jobs').select('*').order('created_at', { ascending: false })
    if (search.trim()) {
      // simple text search across title/description using ilike
      query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`)
    }
    const { data, error } = await query
    if (!error) setJobs(data || [])
    setLoading(false)
  }

  useEffect(() => { fetchJobs() }, [])
  useEffect(() => { const t = setTimeout(fetchJobs, 300); return () => clearTimeout(t) }, [search])

  async function signOut() {
    await supabase.auth.signOut()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Odd Jobs Board</h1>
            <p className="text-xs text-slate-500">Find and post quick gigs near you.</p>
          </div>
          <div className="flex items-center gap-2">
            {session ? (
              <>
                <span className="text-sm text-slate-600">Signed in</span>
                <Button variant="outline" onClick={signOut}>Sign out</Button>
              </>
            ) : null}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="flex-1">
            <Input placeholder="Search jobs…" value={search} onChange={(e)=>setSearch(e.target.value)} />
          </div>
          {session ? (
            <div className="text-sm text-slate-600">Logged in – you can post a job.</div>
          ) : (
            <div className="text-sm text-slate-600">Sign in to post a job.</div>
          )}
        </div>

        {session ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="text-lg font-semibold mb-3">Post a job</h2>
            <PostJob onPosted={fetchJobs} />
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="text-lg font-semibold mb-3">Sign in / Create account</h2>
            <AuthPanel onAuthed={fetchJobs} />
          </div>
        )}

        <section>
          <h2 className="text-lg font-semibold mb-3">Latest jobs</h2>
          {loading ? <div className="text-sm text-slate-500">Loading…</div> : <JobList jobs={jobs} />}
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-8 text-xs text-slate-500">
        Powered by Supabase • Built with React & Tailwind
      </footer>
    </div>
  )
}

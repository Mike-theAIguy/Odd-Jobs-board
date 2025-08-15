import React from 'react'
import { Card, CardHeader, CardContent } from './ui/card'

export default function JobList({ jobs }) {
  if (!jobs?.length) return <div className="text-sm text-slate-500 py-8 text-center">No jobs yet. Be the first to post!</div>
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {jobs.map(j => (
        <Card key={j.id}>
          <CardHeader>
            <div className="text-lg font-semibold">{j.title}</div>
            <div className="text-xs text-slate-500">{new Date(j.created_at).toLocaleString()}</div>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 whitespace-pre-wrap">{j.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
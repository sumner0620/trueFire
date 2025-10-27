'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Login() {
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const [err, setErr] = useState('')
  const router = useRouter()

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block bg-gradient-to-br from-slate-900 via-sky-900 to-sky-600 text-white relative">
        <div className="p-16">
          <h1 className="text-5xl font-bold leading-tight">Welcome<br />Back</h1>
        </div>
      </div>
      <div className="flex items-center justify-center p-8">
        <form
          className="w-full max-w-md bg-white rounded-2xl shadow p-8 space-y-6"
          onSubmit={(e) => {
            e.preventDefault()
            if (!u || !p) return setErr('Missing credentials')
            sessionStorage.setItem('aw_next_user', JSON.stringify({ u }))
            router.push('/lessons')
          }}
        >
          <div className="mx-auto w-10 h-10 rounded border border-neutral-200 grid place-items-center">
            <span className="text-xl">▶︎</span>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Sign in to ArtistWorks</h2>
            <p className="text-sm text-neutral-500 mt-1">New user? <span className="text-brand">Create an account.</span></p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Username</label>
              <input value={u} onChange={(e)=>setU(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand" placeholder="Enter username" />
            </div>
            <div>
              <label className="text-sm font-medium">Password</label>
              <input type="password" value={p} onChange={(e)=>setP(e.target.value)} className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand" placeholder="Enter password" />
            </div>
          </div>
          <button className="w-full py-2 rounded-lg bg-brand text-white font-medium hover:bg-brand/90">Continue</button>
          {err && <p className="text-sm text-red-600">{err}</p>}
        </form>
      </div>
    </div>
  )
}


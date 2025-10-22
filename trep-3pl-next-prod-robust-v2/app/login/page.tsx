
'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Login() {
  const [mode, setMode] = useState<'admin'|'worker'|'client'|''>('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST', headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ mode, username, password })
      })
      if (!res.ok) throw new Error('Credenciales inválidas')
      const { role } = await res.json()
      if (role==='Admin') router.push('/admin')
      else if (role==='Worker') router.push('/worker')
      else router.push('/client')
    } catch (err:any) {
      setError(err.message || 'Error')
    } finally { setLoading(false) }
  }

  return (
    <main className="py-16 max-w-md mx-auto">
      <h1 className="text-3xl font-bold">Ingresar</h1>
      <p className="text-sm text-gray-600 mt-2">Selecciona tu rol e inicia sesión.</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {['admin','worker','client'].map(r => (
          <button key={r}
            onClick={() => setMode(r as any)}
            className={`px-3 py-2 rounded-lg border ${mode===r ? 'bg-gray-900 text-white' : ''}`}>
            {r}
          </button>
        ))}
      </div>
      <form onSubmit={submit} className="mt-6 space-y-3">
        <input className="w-full border rounded-lg px-3 py-2" placeholder="Usuario" value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="w-full border rounded-lg px-3 py-2" type="password" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={loading || !mode} className="w-full px-4 py-2 rounded-xl bg-gray-900 text-white disabled:opacity-50">
          {loading ? 'Ingresando…' : 'Entrar'}
        </button>
      </form>
    </main>
  )
}

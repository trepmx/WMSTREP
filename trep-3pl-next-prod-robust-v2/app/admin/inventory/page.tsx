
'use client'
import { useEffect, useState } from 'react'

type Inv = { sku:string; ean:string; stock:number; location:string; ok:boolean }

export default function AdminInventory() {
  const [rows, setRows] = useState<Inv[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState<string | null>(null)

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/inventory', { cache: 'no-store' })
        if (!res.ok) throw new Error(await res.text())
        setRows(await res.json())
      } catch (e:any) { setError(e.message || 'Error') }
      finally { setLoading(false) }
    })()
  }, [])

  async function save(r: Inv) {
    setSaving(r.sku)
    try {
      const res = await fetch('/api/inventory', {
        method: 'PUT', headers: { 'Content-Type':'application/json' },
        body: JSON.stringify(r)
      })
      if (!res.ok) throw new Error(await res.text())
      const saved = await res.json()
      setRows(prev => prev.map(x => x.sku===saved.sku ? saved : x))
    } catch (e:any) { alert(e.message || 'Error') }
    finally { setSaving(null) }
  }

  return (
    <main className="py-8 space-y-4">
      <h1 className="text-2xl font-bold">Inventario</h1>
      {loading && <p>Cargando…</p>}
      {error && <p className="text-red-600">{error}</p>}
      <div className="overflow-x-auto border rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-3">SKU</th>
              <th className="text-left p-3">EAN</th>
              <th className="text-left p-3">Stock</th>
              <th className="text-left p-3">Ubicación</th>
              <th className="text-left p-3">Estado</th>
              <th className="text-left p-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.sku} className="border-t">
                <td className="p-3">{r.sku}</td>
                <td className="p-3">{r.ean}</td>
                <td className="p-3">
                  <input type="number" className="w-24 border rounded px-2 py-1" value={r.stock}
                    onChange={e => setRows(prev => prev.map(x => x.sku===r.sku ? {...x, stock: Number(e.target.value)} : x))} />
                </td>
                <td className="p-3">
                  <input className="w-28 border rounded px-2 py-1" value={r.location}
                    onChange={e => setRows(prev => prev.map(x => x.sku===r.sku ? {...x, location: e.target.value} : x))} />
                </td>
                <td className="p-3">
                  {r.ok ? <span className="inline-flex px-2 py-1 rounded bg-emerald-100 text-emerald-700">OK</span> :
                          <span className="inline-flex px-2 py-1 rounded bg-rose-100 text-rose-700">Ajustar</span>}
                </td>
                <td className="p-3">
                  <button disabled={saving===r.sku} onClick={() => save(r)} className="px-3 py-1 rounded border">Guardar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}


'use client'
import { useEffect, useState } from 'react'

async function getJSON(url: string, opts?: RequestInit) {
  const res = await fetch(url, { cache: 'no-store', ...opts })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export default function Demo() {
  const [summary, setSummary] = useState<any>(null)
  const [orders, setOrders] = useState<any[]>([])
  const [inv, setInv] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const [s, o, i] = await Promise.all([
          getJSON('/api/data/summary'),
          getJSON('/api/orders'),
          getJSON('/api/inventory'),
        ])
        setSummary(s); setOrders(o); setInv(i)
      } catch (err:any) {
        setError(err.message || 'Error')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      <h1 className="text-3xl font-bold">Demo con API Routes</h1>
      {loading && <p>Cargando…</p>}
      {error && <p className="text-red-600">{error}</p>}

      {summary && (
        <div className="grid lg:grid-cols-4 gap-4">
          {[
            {k:'Inventario',v:summary.inventory},
            {k:'Pedidos pendientes',v:summary.pendingOrders},
            {k:'Ocupación (m³)',v:summary.occupancy_m3},
            {k:'SLA <24h',v:Math.round(summary.sla_24h*100)+'%'},
          ].map(x => (
            <div key={String(x.k)} className="rounded-xl border p-4 bg-gray-50">
              <p className="text-sm text-gray-600">{x.k}</p>
              <p className="text-2xl font-bold">{String(x.v)}</p>
            </div>
          ))}
        </div>
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Pedidos</h2>
        <div className="overflow-x-auto border rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3">Orden</th>
                <th className="text-left p-3">Canal</th>
                <th className="text-left p-3">SKU</th>
                <th className="text-left p-3">Cliente</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Fecha</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o:any) => (
                <tr key={o.id} className="border-t">
                  <td className="p-3">{o.id}</td>
                  <td className="p-3">{o.channel}</td>
                  <td className="p-3">{o.sku}</td>
                  <td className="p-3">{o.customer}</td>
                  <td className="p-3">{o.status}</td>
                  <td className="p-3">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Inventario</h2>
        <div className="overflow-x-auto border rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3">SKU</th>
                <th className="text-left p-3">EAN</th>
                <th className="text-left p-3">Stock</th>
                <th className="text-left p-3">Ubicación</th>
                <th className="text-left p-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {inv.map((r:any) => (
                <tr key={r.sku} className="border-t">
                  <td className="p-3">{r.sku}</td>
                  <td className="p-3">{r.ean}</td>
                  <td className="p-3">{r.stock}</td>
                  <td className="p-3">{r.location}</td>
                  <td className="p-3">
                    {r.ok ? <span className="inline-flex px-2 py-1 rounded bg-emerald-100 text-emerald-700">OK</span> :
                            <span className="inline-flex px-2 py-1 rounded bg-rose-100 text-rose-700">Ajustar</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}


'use client'
import { useEffect, useState } from 'react'

type Order = { id:string; channel:string; sku:string; customer:string; status:string; date:string }

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState<string | null>(null)

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/orders', { cache: 'no-store' })
        if (!res.ok) throw new Error(await res.text())
        setOrders(await res.json())
      } catch (e:any) { setError(e.message || 'Error') }
      finally { setLoading(false) }
    })()
  }, [])

  async function updateStatus(id:string, status:string) {
    setSaving(id)
    try {
      const res = await fetch('/api/orders', {
        method: 'PATCH',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ id, status, actor: 'admin' })
      })
      if (!res.ok) throw new Error(await res.text())
      const updated = await res.json()
      setOrders(prev => prev.map(o => o.id===id ? updated : o))
    } catch (e:any) { alert(e.message || 'Error') }
    finally { setSaving(null) }
  }

  return (
    <main className="py-8 space-y-4">
      <h1 className="text-2xl font-bold">Pedidos</h1>
      {loading && <p>Cargando…</p>}
      {error && <p className="text-red-600">{error}</p>}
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
              <th className="text-left p-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-t">
                <td className="p-3">{o.id}</td>
                <td className="p-3">{o.channel}</td>
                <td className="p-3">{o.sku}</td>
                <td className="p-3">{o.customer}</td>
                <td className="p-3">{o.status}</td>
                <td className="p-3">{o.date}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    {['Pagado','Preparando','Enviado','Cancelado'].map(s => (
                      <button
                        key={s}
                        disabled={saving === o.id}
                        onClick={() => updateStatus(o.id, s)}
                        className="px-2 py-1 rounded border text-xs">
                        {s}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}

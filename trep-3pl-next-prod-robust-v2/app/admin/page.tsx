
import { getJSON } from '@/lib/api'
import type { Summary } from '@/domain/types'

export default async function Page() {
  const summary = await getJSON<Summary>('/api/data/summary')
  return (
    <main className="py-10 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <form action="/api/auth/logout" method="post">
          <button className="px-3 py-2 rounded-lg border">Salir</button>
        </form>
      </div>
      <section className="grid lg:grid-cols-4 gap-4">
        {[
          {k:'Inventario',v:summary.inventory},
          {k:'Pedidos pendientes',v:summary.pendingOrders},
          {k:'Ocupación (m³)',v:summary.occupancy_m3},
          {k:'SLA <24h',v:Math.round(summary.sla_24h*100)+'%'},
        ].map(x => (
          <div key={String(x.k)} className="card p-4 bg-gray-50">
            <p className="text-sm text-gray-600">{x.k}</p>
            <p className="text-2xl font-bold">{String(x.v)}</p>
          </div>
        ))}
      </section>
      <section className="card p-4">
        <h2 className="text-xl font-semibold mb-3">Pedidos</h2>
        <a href="/admin/orders" className="text-blue-600 underline">Ir a Pedidos</a>
      </section>
    </main>
  )
}

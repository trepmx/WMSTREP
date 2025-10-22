
export default function Home() {
  return (
    <main className="py-16 space-y-6">
      <h1 className="text-4xl font-bold">Trep 3PL — Producción</h1>
      <p className="text-gray-600">Base lista para producción con JWT, rutas protegidas y APIs.</p>
      <div className="flex gap-3 flex-wrap">
        <a className="px-5 py-3 rounded-xl bg-gray-900 text-white" href="/login">Ingresar</a>
        <a className="px-5 py-3 rounded-xl border" href="/demo">Demo (API)</a>
        <a className="px-5 py-3 rounded-xl border" href="/admin/orders">Admin · Pedidos</a>
        <a className="px-5 py-3 rounded-xl border" href="/admin/inventory">Admin · Inventario</a>
        <a className="px-5 py-3 rounded-xl border" href="/tools/verification">Herramienta · Verificación</a>
      </div>
    </main>
  )
}

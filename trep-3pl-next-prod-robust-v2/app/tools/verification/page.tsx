
'use client'
import { useState } from 'react'

type Row = { sku:string; ean:string; stock_marketplace:number; price_marketplace:number; stock_system:number; price_system:number }
type Res = { sku:string; ean:string; stock_ok:boolean; price_ok:boolean; stock_diff:number; price_diff:number }

function parseCSV(text: string): Row[] {
  const lines = text.split(/\r?\n/).filter(Boolean)
  const header = lines.shift()?.split(',').map(h => h.trim().toLowerCase()) || []
  const idx = (k:string) => header.indexOf(k)
  return lines.map(l => {
    const c = l.split(',').map(x=>x.trim())
    return {
      sku: c[idx('sku')] || '',
      ean: c[idx('ean')] || '',
      stock_marketplace: Number(c[idx('stock_marketplace')] || 0),
      price_marketplace: Number(c[idx('price_marketplace')] || 0),
      stock_system: Number(c[idx('stock_system')] || 0),
      price_system: Number(c[idx('price_system')] || 0),
    }
  })
}

export default function VerificationTool() {
  const [rows, setRows] = useState<Row[]>([])
  const [res, setRes] = useState<Res[] | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    setError(''); setRows([]); setRes(null)
    const f = e.target.files?.[0]
    if (!f) return
    const text = await f.text()
    try {
      const parsed = parseCSV(text)
      setRows(parsed)
    } catch (err:any) {
      setError('No se pudo parsear el CSV. Revisa encabezados.')
    }
  }

  async function verify() {
    setBusy(true); setError(''); setRes(null)
    try {
      const r = await fetch('/api/verification/marketplaces', {
        method: 'POST', headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ rows })
      })
      if (!r.ok) throw new Error(await r.text())
      setRes(await r.json())
    } catch (e:any) { setError(e.message || 'Error') }
    finally { setBusy(false) }
  }

  return (
    <main className="py-8 space-y-4">
      <h1 className="text-2xl font-bold">Verificación Marketplaces</h1>
      <p className="text-sm text-gray-600">Sube un CSV con columnas: sku, ean, stock_marketplace, price_marketplace, stock_system, price_system</p>
      <input type="file" accept=".csv" onChange={onFile} />
      {rows.length>0 && <button onClick={verify} disabled={busy} className="px-4 py-2 rounded border">{busy?'Verificando…':'Verificar'}</button>}
      {error && <p className="text-red-600">{error}</p>}

      {res && (
        <div className="overflow-x-auto border rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3">SKU</th>
                <th className="text-left p-3">EAN</th>
                <th className="text-left p-3">Stock OK</th>
                <th className="text-left p-3">Δ Stock</th>
                <th className="text-left p-3">Precio OK</th>
                <th className="text-left p-3">Δ Precio</th>
              </tr>
            </thead>
            <tbody>
              {res.map(r => (
                <tr key={r.sku} className="border-t">
                  <td className="p-3">{r.sku}</td>
                  <td className="p-3">{r.ean}</td>
                  <td className="p-3">{r.stock_ok ? 'OK' : 'DIF'}</td>
                  <td className="p-3">{r.stock_diff}</td>
                  <td className="p-3">{r.price_ok ? 'OK' : 'DIF'}</td>
                  <td className="p-3">{r.price_diff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

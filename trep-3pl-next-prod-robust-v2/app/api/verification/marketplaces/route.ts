
import { NextResponse } from 'next/server'
export async function POST(req: Request) {
  const { rows } = await req.json()
  const result = rows.map((r: any) => ({
    sku: r.sku, ean: r.ean,
    stock_ok: Number(r.stock_marketplace) === Number(r.stock_system),
    price_ok: Number(r.price_marketplace) === Number(r.price_system),
    stock_diff: Number(r.stock_marketplace) - Number(r.stock_system),
    price_diff: Number(r.price_marketplace) - Number(r.price_system),
  }))
  return NextResponse.json(result)
}


import type { Order, InventoryItem, Summary } from './types'

let _orders: Order[] = Array.from({length: 20}).map((_,i)=> ({
  id: `TREP2025${String(i+1).padStart(3,'0')}`,
  channel: i%2? 'Amazon' : 'Mercado Libre',
  sku: `SKU-${1000+i}`,
  customer: ['María P.','José L.','Diana R.','Pablo C.'][i%4],
  status: (['Pagado','Preparando','Enviado','Cancelado'] as const)[i%4],
  date: new Date(Date.now() - i*86400000).toISOString().slice(0,10)
}))

let _inventory: InventoryItem[] = [
  { sku:'OFF-001', ean:'750123', stock:10, location:'A-01-03', ok:true },
  { sku:'PA-THERMO-1L', ean:'750456', stock:0, location:'B-02-01', ok:false },
  { sku:'ML-GLS-778', ean:'750789', stock:4, location:'A-03-05', ok:true }
]

export const Repo = {
  async getSummary(): Promise<Summary> {
    return { inventory: _inventory.reduce((a,b)=>a+b.stock,0), pendingOrders: _orders.filter(o=>o.status!=='Enviado' && o.status!=='Cancelado').length, occupancy_m3: 134.7, sla_24h: 0.96 }
  },
  async listOrders(): Promise<Order[]> { return _orders },
  async listInventory(): Promise<InventoryItem[]> { return _inventory },
  async upsertInventory(item: InventoryItem) {
    const i = _inventory.findIndex(x => x.sku === item.sku)
    if (i >= 0) _inventory[i] = item; else _inventory.push(item)
    return item
  },
  async setOrderStatus(id: string, status: Order['status']) {
    const i = _orders.findIndex(o => o.id === id)
    if (i < 0) return null
    _orders[i].status = status
    return _orders[i]
  }
}

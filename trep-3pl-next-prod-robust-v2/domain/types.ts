
export type Role = 'Admin' | 'Worker' | 'Client'

export interface User {
  id: string
  name: string
  role: Role
  workerId?: string
  clientId?: string
}

export interface Order {
  id: string
  channel: string
  sku: string
  customer: string
  status: 'Pagado' | 'Preparando' | 'Enviado' | 'Cancelado'
  date: string // ISO date
}

export interface InventoryItem {
  sku: string
  ean: string
  stock: number
  location: string
  ok: boolean
}

export interface Summary {
  inventory: number
  pendingOrders: number
  occupancy_m3: number
  sla_24h: number
}

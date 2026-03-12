import { useEffect, useState } from 'react'
import api from '../../services/api'

const statuses = ['received','preparing','out_for_delivery','delivered']

type Order = { id:number, total:number, status:string, items:any[] }

export default function AdminOrders(){
  const [orders, setOrders] = useState<Order[]>([])
  const load = async () => { const r = await api.get('/api/v1/orders/admin'); setOrders(r.data) }
  useEffect(()=>{ load() }, [])

  const setStatus = async (order_id:number, status:string) => {
    await api.put('/api/v1/orders/status', { order_id, status })
    load()
  }

  return (
    <div className="space-y-4">
      {orders.map(o => (
        <div key={o.id} className="card p-4">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Order #{o.id} — ₹{o.total.toFixed(2)}</div>
            <select className="px-3 py-1 bg-gray-900 border border-gray-800 rounded" value={o.status} onChange={e=>setStatus(o.id, e.target.value)}>
              {statuses.map(s=>(<option key={s} value={s}>{s}</option>))}
            </select>
          </div>
        </div>
      ))}
    </div>
  )
}

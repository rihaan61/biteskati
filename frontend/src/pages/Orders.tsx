import { useEffect, useState } from 'react'
import api from '../services/api'

type Order = { id:number, total:number, status:string, payment_status:string, items:any[], created_at?:string }

export default function Orders(){
  const [orders, setOrders] = useState<Order[]>([])
  useEffect(()=>{ (async()=>{ const r = await api.get('/api/v1/orders/user'); setOrders(r.data) })() }, [])

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Your Orders</h1>
      <div className="space-y-4">
        {orders.map(o=> (
          <div key={o.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">Order #{o.id}</div>
                <div className="text-sm text-gray-400">{o.items.length} items</div>
              </div>
              <div className="text-neon-green font-bold">₹{o.total.toFixed(2)}</div>
            </div>
            <div className="mt-2 text-sm">Status: <span className="text-neon-green">{o.status}</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}

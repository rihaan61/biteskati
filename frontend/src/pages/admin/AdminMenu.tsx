import { useEffect, useState } from 'react'
import api from '../../services/api'

type Item = { id:number, name:string, description?:string, image_url?:string, price:number, rating:number, category:string, is_available:boolean }

export default function AdminMenu(){
  const [items, setItems] = useState<Item[]>([])
  const [f, setF] = useState<Partial<Item>>({ category: 'Kati Rolls', price: 100, name: ''})

  const load = async () => { const r = await api.get('/api/v1/menu/'); setItems(r.data) }
  useEffect(()=>{ load() }, [])

  const save = async () => {
    await api.post('/api/v1/menu', f)
    setF({ category: 'Kati Rolls', price: 100, name: ''})
    load()
  }

  return (
    <div>
      <div className="card p-4 mb-6">
        <h2 className="font-semibold mb-2">Add Item</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <input className="px-3 py-2 bg-gray-900 border border-gray-800 rounded" placeholder="Name" value={f.name||''} onChange={e=>setF({...f, name:e.target.value})}/>
          <input className="px-3 py-2 bg-gray-900 border border-gray-800 rounded" placeholder="Image URL" value={f.image_url||''} onChange={e=>setF({...f, image_url:e.target.value})}/>
          <input className="px-3 py-2 bg-gray-900 border border-gray-800 rounded" placeholder="Category" value={f.category||''} onChange={e=>setF({...f, category:e.target.value})}/>
          <input className="px-3 py-2 bg-gray-900 border border-gray-800 rounded" placeholder="Price" type="number" value={f.price||0} onChange={e=>setF({...f, price:parseFloat(e.target.value||'0')})}/>
          <textarea className="px-3 py-2 bg-gray-900 border border-gray-800 rounded col-span-2" placeholder="Description" value={f.description||''} onChange={e=>setF({...f, description:e.target.value})}/>
          <button className="btn-primary col-span-2" onClick={save}>Save</button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map(it => (
          <div key={it.id} className="card p-4">
            <img src={it.image_url || `https://picsum.photos/seed/${it.id}/600/400`} className="rounded mb-3"/>
            <div className="font-semibold">{it.name}</div>
            <div className="text-sm text-gray-400">{it.category}</div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-neon-green font-bold">₹{it.price.toFixed(2)}</span>
              <button className="px-3 py-1 border border-red-500 text-red-400 rounded" onClick={async()=>{ await api.delete(`/api/v1/menu/${it.id}`); load() }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

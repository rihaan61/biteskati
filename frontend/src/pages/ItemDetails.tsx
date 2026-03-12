import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import { useAppDispatch } from '../hooks'
import { addItem } from '../store/slices/cart'

type Item = { id:number, name:string, description?:string, image_url?:string, price:number, rating:number, category:string, ingredients?:string }

export default function ItemDetails(){
  const { id } = useParams()
  const [item, setItem] = useState<Item | null>(null)
  const [qty, setQty] = useState(1)
  const dispatch = useAppDispatch()

  useEffect(() => { (async()=>{ const res = await api.get(`/api/v1/menu/${id}`); setItem(res.data) })() }, [id])

  if (!item) return <div className="max-w-4xl mx-auto px-4 py-8">Loading...</div>

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">
      <img src={item.image_url || `https://picsum.photos/seed/${item.id}/800/600`} className="rounded-xl"/>
      <div>
        <h1 className="text-3xl font-bold">{item.name}</h1>
        <p className="text-gray-300 mt-2">{item.description}</p>
        {item.ingredients && <p className="text-sm text-gray-400 mt-2">Ingredients: {item.ingredients}</p>}
        <div className="mt-6 flex items-center gap-3">
          <span className="text-neon-green text-2xl font-bold">₹{item.price.toFixed(2)}</span>
          <input type="number" min={1} value={qty} onChange={e=>setQty(parseInt(e.target.value||'1'))} className="w-20 px-2 py-1 bg-gray-900 border border-gray-800 rounded" />
          <button className="btn-primary" onClick={()=>dispatch(addItem({id:item.id, name:item.name, price:item.price, image_url:item.image_url, qty}))}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

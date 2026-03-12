import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import { useAppDispatch } from '../hooks'
import { addItem } from '../store/slices/cart'

type Item = { id:number, name:string, description?:string, image_url?:string, price:number, rating:number, category:string }

export default function Menu(){
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('')
  const dispatch = useAppDispatch()

  useEffect(() => { fetchItems() }, [category, sort])

  const fetchItems = async () => {
    setLoading(true)
    const res = await api.get(`/api/v1/menu/`, { params: { category: category || undefined, search: search || undefined, sort: sort || undefined }})
    setItems(res.data)
    setLoading(false)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Menu</h1>
      <div className="flex flex-wrap gap-3 mb-6">
        <input className="px-3 py-2 rounded bg-gray-900 border border-gray-800 w-72" placeholder="Search" value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={(e)=> e.key==='Enter' && fetchItems()} />
        <select className="px-3 py-2 rounded bg-gray-900 border border-gray-800" value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {['Kati Rolls','Veg Rolls','Chicken Rolls','Snacks','Beverages','Combos'].map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="px-3 py-2 rounded bg-gray-900 border border-gray-800" value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="">Sort: Popular</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
        <button className="btn-primary" onClick={fetchItems}>Apply</button>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {Array.from({length:6}).map((_,i)=> <div key={i} className="card p-4 h-60 skeleton" />)}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map(it => (
            <div key={it.id} className="card p-4">
              <Link to={`/item/${it.id}`}>
                <img src={it.image_url || `https://picsum.photos/seed/${it.id}/600/400`} className="rounded mb-3" loading="lazy"/>
                <h3 className="font-semibold">{it.name}</h3>
              </Link>
              <div className="flex items-center justify-between mt-2">
                <span className="text-neon-green font-semibold">₹{it.price.toFixed(2)}</span>
                <button className="btn-primary" onClick={()=>dispatch(addItem({id:it.id, name:it.name, price:it.price, image_url:it.image_url, qty:1}))}>Add</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

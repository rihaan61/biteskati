import { useAppDispatch, useAppSelector } from '../hooks'
import { removeItem, setQty } from '../store/slices/cart'
import { Link } from 'react-router-dom'

export default function Cart(){
  const { items } = useAppSelector(s => s.cart)
  const dispatch = useAppDispatch()
  const subtotal = items.reduce((s,i)=> s + i.price * i.qty, 0)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>
      {items.length === 0 ? (
        <div className="card p-6">Cart is empty. <Link to="/menu" className="text-neon-green ml-2">Browse menu</Link></div>
      ) : (
        <div className="card p-4">
          {items.map(it => (
            <div key={it.id} className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0">
              <div className="flex items-center gap-3">
                <img src={it.image_url || `https://picsum.photos/seed/${it.id}/80/80`} className="w-16 h-16 rounded"/>
                <div>
                  <div className="font-semibold">{it.name}</div>
                  <div className="text-sm text-gray-400">₹{it.price.toFixed(2)}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input type="number" min={1} value={it.qty} onChange={e=>dispatch(setQty({id:it.id, qty: parseInt(e.target.value||'1')}))} className="w-20 px-2 py-1 bg-gray-900 border border-gray-800 rounded" />
                <button className="px-3 py-1 border border-red-500 text-red-400 rounded" onClick={()=>dispatch(removeItem(it.id))}>Remove</button>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between mt-4">
            <div className="text-lg">Subtotal</div>
            <div className="text-neon-green font-bold">₹{subtotal.toFixed(2)}</div>
          </div>
          <div className="mt-4 text-right">
            <Link to="/checkout" className="btn-primary">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  )
}

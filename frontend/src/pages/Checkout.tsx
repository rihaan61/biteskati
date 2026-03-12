import { useState } from 'react'
import api from '../services/api'
import { useAppDispatch, useAppSelector } from '../hooks'
import { clear } from '../store/slices/cart'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

export default function Checkout(){
  const { items } = useAppSelector(s=>s.cart)
  const dispatch = useAppDispatch()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [method, setMethod] = useState<'cod'|'stripe'>('cod')
  const nav = useNavigate()

  const submit = async () => {
    try {
      const payload = { items: items.map(i=>({item_id:i.id, name:i.name, qty:i.qty, price:i.price})), delivery_address: address, phone, payment_method: method }
      const res = await api.post('/api/v1/orders/', payload)
      toast.success('Order placed!')
      dispatch(clear())
      nav(`/orders`)
    } catch (e:any) {
      toast.error(e?.response?.data?.detail || 'Failed to place order')
    }
  }

  const subtotal = items.reduce((s,i)=> s + i.price * i.qty, 0)
  const tax = +(subtotal * 0.05).toFixed(2)
  const delivery = subtotal < 300 ? 30 : 0
  const total = +(subtotal + tax + delivery).toFixed(2)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">
      <div className="card p-4">
        <h2 className="font-bold text-xl mb-3">Customer Details</h2>
        <input className="w-full mb-2 px-3 py-2 bg-gray-900 border border-gray-800 rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="w-full mb-2 px-3 py-2 bg-gray-900 border border-gray-800 rounded" placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} />
        <textarea className="w-full mb-2 px-3 py-2 bg-gray-900 border border-gray-800 rounded" placeholder="Delivery address" value={address} onChange={e=>setAddress(e.target.value)} />
        <div className="flex gap-4 mt-2">
          <label className="flex items-center gap-2"><input type="radio" checked={method==='cod'} onChange={()=>setMethod('cod')} /> Cash on Delivery</label>
          <label className="flex items-center gap-2"><input type="radio" checked={method==='stripe'} onChange={()=>setMethod('stripe')} /> Card (Stripe)</label>
        </div>
        <button className="btn-primary mt-4 w-full" onClick={submit}>Place Order</button>
      </div>
      <div className="card p-4 h-fit">
        <h2 className="font-bold text-xl mb-3">Order Summary</h2>
        <div className="space-y-2 text-sm">
          {items.map(i=> (
            <div key={i.id} className="flex justify-between"><span>{i.name} x{i.qty}</span><span>₹{(i.price*i.qty).toFixed(2)}</span></div>
          ))}
        </div>
        <div className="h-px bg-gray-800 my-3" />
        <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between"><span>Tax</span><span>₹{tax.toFixed(2)}</span></div>
        <div className="flex justify-between"><span>Delivery</span><span>₹{delivery.toFixed(2)}</span></div>
        <div className="flex justify-between font-bold text-neon-green mt-2"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
      </div>
    </div>
  )
}

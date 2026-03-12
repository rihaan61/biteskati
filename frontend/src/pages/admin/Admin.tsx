import { Routes, Route, Link } from 'react-router-dom'
import AdminMenu from './AdminMenu'
import AdminOrders from './AdminOrders'

export default function Admin(){
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Admin Panel</h1>
      <div className="flex gap-4 mb-4">
        <Link to="menu" className="px-3 py-1 border border-gray-700 rounded hover:border-neon-green">Menu</Link>
        <Link to="orders" className="px-3 py-1 border border-gray-700 rounded hover:border-neon-green">Orders</Link>
      </div>
      <Routes>
        <Route path="menu" element={<AdminMenu />} />
        <Route path="orders" element={<AdminOrders />} />
      </Routes>
    </div>
  )
}

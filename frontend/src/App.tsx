import { Routes, Route, Link, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Home from './pages/Home'
import Menu from './pages/Menu'
import ItemDetails from './pages/ItemDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Admin from './pages/admin/Admin'
import { useAppSelector } from './hooks'

function Navbar() {
  const cartCount = useAppSelector(s => s.cart.items.reduce((a, b) => a + b.qty, 0))
  const isAuthed = !!useAppSelector(s => s.auth.token)
  const role = useAppSelector(s => s.auth.role)
  return (
    <nav className="sticky top-0 z-40 bg-gray-950/90 backdrop-blur border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold text-neon-green" style={{textShadow:'0 0 8px #00ff88'}}>BITES KATI ZONE</Link>
        <div className="flex items-center gap-4">
          <Link to="/menu" className="hover:text-neon-green">Menu</Link>
          <Link to="/orders" className="hover:text-neon-green">Orders</Link>
          {role === 'admin' && <Link to="/admin" className="hover:text-neon-green">Admin</Link>}
          <Link to="/cart" className="relative hover:text-neon-green">Cart
            <span className="ml-1 px-2 py-0.5 text-sm bg-neon-green text-gray-900 rounded-full">{cartCount}</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/item/:id" element={<ItemDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/admin/*" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer position="bottom-right" theme="dark" />
    </div>
  )
}

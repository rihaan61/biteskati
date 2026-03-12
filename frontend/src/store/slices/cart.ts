import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type CartItem = { id: number, name: string, price: number, image_url?: string, qty: number }

type CartState = { items: CartItem[] }

const initial: CartState = { items: JSON.parse(localStorage.getItem('cart') || '[]') }

const save = (s: CartState) => localStorage.setItem('cart', JSON.stringify(s.items))

const slice = createSlice({
  name: 'cart',
  initialState: initial,
  reducers: {
    addItem(state, action: PayloadAction<CartItem>) {
      const i = state.items.findIndex(x => x.id === action.payload.id)
      if (i >= 0) state.items[i].qty += action.payload.qty
      else state.items.push(action.payload)
      save(state)
    },
    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter(i => i.id !== action.payload)
      save(state)
    },
    setQty(state, action: PayloadAction<{id: number, qty: number}>) {
      const it = state.items.find(i => i.id === action.payload.id)
      if (it) it.qty = action.payload.qty
      save(state)
    },
    clear(state) { state.items = []; save(state) }
  }
})

export const { addItem, removeItem, setQty, clear } = slice.actions
export default slice.reducer

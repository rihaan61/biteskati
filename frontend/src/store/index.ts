import { configureStore } from '@reduxjs/toolkit'
import auth from './slices/auth'
import cart from './slices/cart'

export const store = configureStore({
  reducer: { auth, cart },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

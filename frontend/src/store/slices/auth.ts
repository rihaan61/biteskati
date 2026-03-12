import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type AuthState = { token: string | null, role: 'admin' | 'customer' | null, email: string | null }
const initialState: AuthState = {
  token: localStorage.getItem('token'),
  role: (localStorage.getItem('role') as any) || null,
  email: localStorage.getItem('email'),
}

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<AuthState>) {
      Object.assign(state, action.payload)
      localStorage.setItem('token', state.token || '')
      if (state.role) localStorage.setItem('role', state.role)
      if (state.email) localStorage.setItem('email', state.email)
    },
    logout(state) {
      state.token = null; state.role = null; state.email = null
      localStorage.removeItem('token'); localStorage.removeItem('role'); localStorage.removeItem('email')
    }
  }
})

export const { setAuth, logout } = slice.actions
export default slice.reducer

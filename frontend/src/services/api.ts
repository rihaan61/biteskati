import axios from 'axios'

const base = (window as any).__API_BASE__ || (import.meta as any).env.VITE_API_BASE || 'http://localhost:8000'
const api = axios.create({ baseURL: base.replace(/\/$/, '') + '/api/v1' })

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api

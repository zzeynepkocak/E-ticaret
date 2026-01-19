import axios from 'axios'
import { mockProducts } from './mock-products'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token')
        // Optionally redirect to login
      }
    }
    return Promise.reject(error)
  }
)

// API Service functions
export const productService = {
  getAll: async () => {
    try {
      const response = await api.get('/products')
      return response.data
    } catch (error) {
      // Fallback for local dev when backend is not reachable
      console.warn(
        'Backend is unreachable. Serving mock products for local dev.',
        error
      )
      return mockProducts
    }
  },
  getById: async (id: string) => {
    const response = await api.get(`/products/${id}`)
    return response.data
  },
  create: async (data: any) => {
    const response = await api.post('/products', data)
    return response.data
  },
  update: async (id: string, data: any) => {
    const response = await api.patch(`/products/${id}`, data)
    return response.data
  },
  delete: async (id: string) => {
    const response = await api.delete(`/products/${id}`)
    return response.data
  },
}

export const authService = {
  register: async (data: { email: string; password: string; name?: string }) => {
    const response = await api.post('/auth/register', data)
    if (response.data.access_token) {
      localStorage.setItem('token', response.data.access_token)
    }
    return response.data
  },
  login: async (data: { email: string; password: string }) => {
    const response = await api.post('/auth/login', data)
    if (response.data.access_token) {
      localStorage.setItem('token', response.data.access_token)
    }
    return response.data
  },
  logout: () => {
    localStorage.removeItem('token')
  },
}

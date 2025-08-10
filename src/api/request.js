import axios from 'axios'
import { useUserStore } from '../stores/useUserStore'
import { useAppStore } from '../stores/useAppStore'

const request = axios.create({
  baseURL: '/api',  // 使用代理路径
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

request.interceptors.request.use(
  config => {
    const userStore = useUserStore()
    const appStore = useAppStore()
    
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`
    }
    
    appStore.setLoading(true)
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

request.interceptors.response.use(
  response => {
    const appStore = useAppStore()
    appStore.setLoading(false)
    
    return response.data
  },
  error => {
    const appStore = useAppStore()
    const userStore = useUserStore()
    
    appStore.setLoading(false)
    
    if (error.response?.status === 401) {
      userStore.logout()
      window.location.href = '/login'
    }
    
    return Promise.reject(error)
  }
)

export default request
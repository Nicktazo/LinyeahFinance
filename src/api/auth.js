import axios from 'axios'
import CryptoJS from 'crypto-js'

// API配置
const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://test.imagecolor.cn/api',
  appId: import.meta.env.VITE_APP_ID || '10003843330000256',
  appSecret: import.meta.env.VITE_APP_SECRET || '100003674326399147'
}

// 生成MD5签名
export function generateSign(userName, password, remoteHost, timestamp) {
  // 根据C#代码，参数顺序必须是：AppId, UserName, Password, RemoteHost, Timestamp
  const url = `AppId=${API_CONFIG.appId}&UserName=${userName}&Password=${password}&RemoteHost=${remoteHost}&Timestamp=${timestamp}`
  const str = `${url}&key=${API_CONFIG.appSecret}`
  
  console.log('AppId:', API_CONFIG.appId)
  console.log('AppSecret:', API_CONFIG.appSecret)
  console.log('签名前字符串:', str)
  
  // MD5加密，根据C#代码需要转换为大写
  const sign = CryptoJS.MD5(str).toString().toUpperCase()
  
  console.log('生成的签名:', sign)
  return sign
}

// 获取认证Token
export async function getAuthToken(username, password) {
  const timestamp = Date.now() // 13位毫秒时间戳
  const remoteHost = 'localhost' // 使用localhost
  const sign = generateSign(username, password, remoteHost, timestamp)
  
  const requestData = {
    AppId: API_CONFIG.appId,
    UserName: username,
    Password: password,
    Timestamp: timestamp,
    RemoteHost: remoteHost,
    Sign: sign
  }
  
  console.log('请求数据:', JSON.stringify(requestData, null, 2))
  
  try {
    // 使用相对路径，让vite代理处理
    const response = await axios.post(
      `/api/pricetable/GetAuthToken`,
      requestData,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
    
    return response.data
  } catch (error) {
    console.error('获取Token失败:', error)
    throw error
  }
}

// 创建已认证的axios实例
export function createAuthenticatedRequest(token) {
  const instance = axios.create({
    baseURL: API_CONFIG.baseURL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  })
  
  // 请求拦截器
  instance.interceptors.request.use(
    config => {
      // 可以在这里添加其他请求前的处理
      return config
    },
    error => {
      return Promise.reject(error)
    }
  )
  
  // 响应拦截器
  instance.interceptors.response.use(
    response => {
      return response.data
    },
    error => {
      if (error.response?.status === 401) {
        // Token过期，需要重新登录
        localStorage.removeItem('token')
        window.location.href = '/login'
      }
      return Promise.reject(error)
    }
  )
  
  return instance
}
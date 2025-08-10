import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)
  const token = ref(localStorage.getItem('token') || '')
  const permissions = ref([])

  const setUserInfo = (info) => {
    userInfo.value = info
  }

  const setToken = (newToken) => {
    token.value = newToken
    if (newToken) {
      localStorage.setItem('token', newToken)
    } else {
      localStorage.removeItem('token')
    }
  }

  const logout = () => {
    userInfo.value = null
    token.value = ''
    permissions.value = []
    localStorage.removeItem('token')
  }

  return {
    userInfo,
    token,
    permissions,
    setUserInfo,
    setToken,
    logout
  }
})
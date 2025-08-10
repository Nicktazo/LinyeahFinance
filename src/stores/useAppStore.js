import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const isMobile = ref(false)
  const loading = ref(false)
  const theme = ref('light')

  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  const setMobile = (value) => {
    isMobile.value = value
    if (value) {
      sidebarCollapsed.value = true
    }
  }

  const setLoading = (value) => {
    loading.value = value
  }

  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme.value)
  }

  return {
    sidebarCollapsed,
    isMobile,
    loading,
    theme,
    toggleSidebar,
    setMobile,
    setLoading,
    toggleTheme
  }
})
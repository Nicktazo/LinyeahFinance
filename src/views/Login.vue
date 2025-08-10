<template>
  <div class="login-container">
    <el-card class="login-card">
      <template #header>
        <div class="login-header">
          <h1>灵燕财务系统</h1>
          <p>企业级财务管理平台</p>
        </div>
      </template>
      
      <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules" label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input 
            v-model="loginForm.username" 
            placeholder="请输入用户名" 
            :prefix-icon="User"
            size="large"
          />
        </el-form-item>
        
        <el-form-item label="密码" prop="password">
          <el-input 
            v-model="loginForm.password" 
            type="password" 
            placeholder="请输入密码" 
            :prefix-icon="Lock"
            size="large"
            show-password
            @keyup.enter="handleLogin"
          />
        </el-form-item>
        
        <el-form-item>
          <el-checkbox v-model="loginForm.remember">记住密码</el-checkbox>
        </el-form-item>
        
        <el-form-item>
          <el-button 
            type="primary" 
            size="large" 
            :loading="loading" 
            @click="handleLogin"
            style="width: 100%"
          >
            登 录
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/useUserStore'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import { getAuthToken } from '../api/auth'

const router = useRouter()
const userStore = useUserStore()

const loginFormRef = ref()
const loading = ref(false)

const loginForm = reactive({
  username: 'dcw',
  password: '123456',
  remember: false
})

const loginRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  const valid = await loginFormRef.value.validate()
  if (!valid) return
  
  loading.value = true
  
  try {
    // 调用真实API获取token
    const response = await getAuthToken(loginForm.username, loginForm.password)
    
    if (response && (response.RespCode === '0' || response.RespCode === 0)) {
      // 保存token和用户信息
      const token = response.Data?.Token || response.Token || response.data?.token
      userStore.setToken(token)
      userStore.setUserInfo({
        id: response.Data?.UserId || 1,
        name: loginForm.username,
        role: 'admin'
      })
      
      // 如果选择记住密码，保存到localStorage
      if (loginForm.remember) {
        localStorage.setItem('savedUsername', loginForm.username)
      } else {
        localStorage.removeItem('savedUsername')
      }
      
      ElMessage.success('登录成功')
      router.push('/dashboard')
    } else {
      ElMessage.error(response?.RespMsg || response?.Message || '登录失败，请检查用户名和密码')
    }
  } catch (error) {
    console.error('登录错误:', error)
    ElMessage.error(error.response?.data?.Message || '登录失败，请检查网络连接')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #0071e3 0%, #1e3a5f 100%);
}

.login-card {
  width: 420px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.login-header {
  text-align: center;
  padding: 10px 0;
}

.login-header h1 {
  color: #303133;
  font-size: 28px;
  margin: 0 0 10px;
}

.login-header p {
  color: #909399;
  font-size: 14px;
  margin: 0;
}

:deep(.el-card__header) {
  border-bottom: 1px solid #e4e7ed;
  padding-bottom: 20px;
}

:deep(.el-card__body) {
  padding: 30px 25px;
}
</style>
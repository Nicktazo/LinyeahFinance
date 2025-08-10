<template>
  <el-container class="layout-container">
    <el-aside :width="isCollapse ? '64px' : '200px'" class="aside-menu">
      <div class="logo">
        <span v-if="!isCollapse">灵燕财务系统</span>
        <span v-else>灵燕</span>
      </div>
      
      <el-menu
        :default-active="activeMenu"
        class="el-menu-vertical"
        :collapse="isCollapse"
        :collapse-transition="false"
        router
      >
        <el-menu-item index="/dashboard">
          <el-icon><DataAnalysis /></el-icon>
          <template #title>仪表板</template>
        </el-menu-item>
        
        <el-sub-menu index="payment">
          <template #title>
            <el-icon><CreditCard /></el-icon>
            <span>付款管理</span>
          </template>
          <el-menu-item index="/payment">付款列表</el-menu-item>
          <el-menu-item index="/payment/create">新建付款</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="bank">
          <template #title>
            <el-icon><OfficeBuilding /></el-icon>
            <span>银行账务</span>
          </template>
          <el-menu-item index="/bank">日记账</el-menu-item>
          <el-menu-item index="/bank/reconciliation">银行对账</el-menu-item>
        </el-sub-menu>
        
        <el-menu-item index="/reconciliation">
          <el-icon><Finished /></el-icon>
          <template #title>勾稽管理</template>
        </el-menu-item>
        
        <el-sub-menu index="purchase">
          <template #title>
            <el-icon><ShoppingCart /></el-icon>
            <span>采购管理</span>
          </template>
          <el-menu-item index="/supplier">供应商管理</el-menu-item>
          <el-menu-item index="/purchase">采购订单</el-menu-item>
          <el-menu-item index="/outsourcing">外发管理</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="reports">
          <template #title>
            <el-icon><DataBoard /></el-icon>
            <span>报表中心</span>
          </template>
          <el-menu-item index="/reports">报表总览</el-menu-item>
          <el-menu-item index="/reports/financial">财务报表</el-menu-item>
          <el-menu-item index="/reports/analysis">分析报表</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    
    <el-container>
      <el-header class="header">
        <div class="header-left">
          <el-icon class="collapse-btn" @click="isCollapse = !isCollapse">
            <Expand v-if="isCollapse" />
            <Fold v-else />
          </el-icon>
          
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item v-if="$route.meta.title">{{ $route.meta.title }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        
        <div class="header-right">
          <el-button :icon="Refresh" circle @click="handleRefresh" />
          <el-button :icon="FullScreen" circle @click="toggleFullScreen" />
          
          <el-dropdown class="user-dropdown">
            <span class="el-dropdown-link">
              <el-avatar size="small">{{ userInfo?.name?.[0] || 'U' }}</el-avatar>
              <span class="user-name">{{ userInfo?.name || '用户' }}</span>
              <el-icon><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item :icon="User">个人中心</el-dropdown-item>
                <el-dropdown-item :icon="Setting">系统设置</el-dropdown-item>
                <el-dropdown-item divided :icon="SwitchButton" @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      
      <el-main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../stores/useUserStore'
import { ElMessage } from 'element-plus'
import {
  Expand,
  Fold,
  Refresh,
  FullScreen,
  ArrowDown,
  User,
  Setting,
  SwitchButton,
  DataAnalysis,
  CreditCard,
  OfficeBuilding,
  Finished,
  ShoppingCart,
  DataBoard
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const isCollapse = ref(false)
const userInfo = computed(() => userStore.userInfo)
const activeMenu = computed(() => route.path)

const handleRefresh = () => {
  window.location.reload()
}

const toggleFullScreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
  } else {
    document.exitFullscreen()
  }
}

const handleLogout = () => {
  userStore.logout()
  ElMessage.success('退出成功')
  router.push('/login')
}

// 设置页面标题
document.title = '灵燕财务系统'
</script>

<style scoped>
.layout-container {
  height: 100vh;
}

.aside-menu {
  background: linear-gradient(180deg, #1e3a5f 0%, #0f2744 100%);
  transition: width 0.3s;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
}

.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.5px;
  background: linear-gradient(180deg, #2c4f7c 0%, #1e3a5f 100%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.el-menu-vertical {
  border-right: none;
  background: transparent;
}

.el-menu-vertical:not(.el-menu--collapse) {
  width: 200px;
}

:deep(.el-menu) {
  background: transparent;
}

:deep(.el-menu-item) {
  color: rgba(255, 255, 255, 0.85);
  transition: all 0.3s;
}

:deep(.el-menu-item:hover) {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

:deep(.el-menu-item.is-active) {
  background: linear-gradient(90deg, #0071e3 0%, #0077ed 100%);
  color: #fff;
  font-weight: 500;
}

:deep(.el-sub-menu__title) {
  color: rgba(255, 255, 255, 0.85);
}

:deep(.el-sub-menu__title:hover) {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

:deep(.el-menu .el-menu-item) {
  background: rgba(0, 0, 0, 0.1);
}

:deep(.el-menu .el-menu-item:hover) {
  background: rgba(255, 255, 255, 0.1);
}

:deep(.el-menu .el-menu-item.is-active) {
  background: linear-gradient(90deg, #0071e3 0%, #0077ed 100%);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  border-bottom: 1px solid #e6e6e6;
  background-color: #fff;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.collapse-btn {
  font-size: 20px;
  cursor: pointer;
  transition: color 0.3s;
}

.collapse-btn:hover {
  color: #409eff;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-dropdown {
  cursor: pointer;
}

.el-dropdown-link {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-name {
  margin-left: 5px;
}

.main-content {
  background-color: #f5f7fa;
  padding: 20px;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
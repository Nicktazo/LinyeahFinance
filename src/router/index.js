import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '../layouts/DefaultLayout.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue'),
        meta: { title: '仪表板' }
      },
      {
        path: 'payment',
        name: 'Payment',
        component: () => import('../views/payment/PaymentList.vue'),
        meta: { title: '付款管理' }
      },
      {
        path: 'payment/create',
        name: 'PaymentCreate',
        component: () => import('../views/payment/PaymentForm.vue'),
        meta: { title: '创建付款单' }
      },
      {
        path: 'payment/:id',
        name: 'PaymentDetail',
        component: () => import('../views/payment/PaymentDetail.vue'),
        meta: { title: '付款详情' }
      },
      {
        path: 'bank',
        name: 'BankJournal',
        component: () => import('../views/bank/BankJournal.vue'),
        meta: { title: '银行日记账' }
      },
      {
        path: 'bank/reconciliation',
        name: 'BankReconciliation',
        component: () => import('../views/bank/BankReconciliation.vue'),
        meta: { title: '银行对账' }
      },
      {
        path: 'reconciliation',
        name: 'Reconciliation',
        component: () => import('../views/reconciliation/ReconciliationList.vue'),
        meta: { title: '勾稽管理' }
      },
      {
        path: 'supplier',
        name: 'Supplier',
        component: () => import('../views/supplier/SupplierList.vue'),
        meta: { title: '供应商管理' }
      },
      {
        path: 'purchase',
        name: 'Purchase',
        component: () => import('../views/purchase/PurchaseList.vue'),
        meta: { title: '采购管理' }
      },
      {
        path: 'purchase/create',
        name: 'PurchaseCreate',
        component: () => import('../views/purchase/PurchaseForm.vue'),
        meta: { title: '创建采购单' }
      },
      {
        path: 'outsourcing',
        name: 'Outsourcing',
        component: () => import('../views/purchase/OutsourcingList.vue'),
        meta: { title: '外发管理' }
      },
      {
        path: 'reports',
        name: 'Reports',
        component: () => import('../views/reports/ReportDashboard.vue'),
        meta: { title: '报表中心' }
      },
      {
        path: 'reports/financial',
        name: 'FinancialReport',
        component: () => import('../views/reports/FinancialReport.vue'),
        meta: { title: '财务报表' }
      },
      {
        path: 'reports/analysis',
        name: 'AnalysisReport',
        component: () => import('../views/reports/AnalysisReport.vue'),
        meta: { title: '分析报表' }
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { title: '登录' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title || '灵燕'} - 灵燕财务系统`
  
  // 检查是否需要登录
  const token = localStorage.getItem('token')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
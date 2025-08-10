<template>
  <div class="dashboard">
    <el-row :gutter="20" class="dashboard-cards">
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <el-statistic title="待付款总额" :value="1234567.89" prefix="¥" />
          <div class="stat-footer">
            <span class="stat-change positive">
              <el-icon><CaretTop /></el-icon>
              12.5%
            </span>
            <span>较上月</span>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <el-statistic title="本月已付款" :value="987654.32" prefix="¥" />
          <div class="stat-footer">
            <span class="stat-change negative">
              <el-icon><CaretBottom /></el-icon>
              3.2%
            </span>
            <span>较上月</span>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <el-statistic title="待勾稽笔数" :value="245" suffix="笔" />
          <div class="stat-footer">
            <el-tag type="warning" size="small">待处理</el-tag>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card class="stat-card">
          <el-statistic title="银行余额" :value="5678901.23" prefix="¥" />
          <div class="stat-footer">
            <span class="stat-change positive">
              <el-icon><CaretTop /></el-icon>
              8.7%
            </span>
            <span>较上月</span>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="dashboard-content">
      <el-col :xs="24" :lg="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>付款趋势</span>
              <el-radio-group v-model="chartPeriod" size="small">
                <el-radio-button label="week">本周</el-radio-button>
                <el-radio-button label="month">本月</el-radio-button>
                <el-radio-button label="year">本年</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div class="chart-container">
            <div class="chart-placeholder">图表区域 - 付款趋势分析</div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="8">
        <el-card>
          <template #header>
            <span>最近活动</span>
          </template>
          <el-timeline>
            <el-timeline-item
              v-for="(activity, index) in activities"
              :key="index"
              :timestamp="activity.timestamp"
              placement="top"
              :type="activity.type"
            >
              <div>
                <strong>{{ activity.title }}</strong>
                <p>{{ activity.content }}</p>
              </div>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="dashboard-tables">
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>待审批付款单</span>
              <el-button type="primary" link @click="goToPayment">查看全部</el-button>
            </div>
          </template>
          <el-table :data="pendingPayments" style="width: 100%">
            <el-table-column prop="no" label="单号" width="120" />
            <el-table-column prop="payee" label="收款方" />
            <el-table-column prop="amount" label="金额">
              <template #default="scope">
                ¥{{ scope.row.amount.toLocaleString() }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="80">
              <template #default>
                <el-button type="primary" link size="small">审批</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>最新采购订单</span>
              <el-button type="primary" link @click="goToPurchase">查看全部</el-button>
            </div>
          </template>
          <el-table :data="recentPurchases" style="width: 100%">
            <el-table-column prop="no" label="订单号" width="120" />
            <el-table-column prop="supplier" label="供应商" />
            <el-table-column prop="status" label="状态">
              <template #default="scope">
                <el-tag :type="getStatusType(scope.row.status)" size="small">
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="80">
              <template #default>
                <el-button type="primary" link size="small">详情</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { CaretTop, CaretBottom } from '@element-plus/icons-vue'

const router = useRouter()
const chartPeriod = ref('month')

const activities = ref([
  { title: '付款申请 #PAY20240101', content: '张三提交了费用报销申请', timestamp: '2小时前', type: 'primary' },
  { title: '采购订单 #PO20240102', content: '供应商A的订单已确认', timestamp: '4小时前', type: 'success' },
  { title: '银行对账', content: '1月份对账完成，无差异', timestamp: '6小时前', type: 'success' },
  { title: '付款审批', content: '李四拒绝了付款申请', timestamp: '8小时前', type: 'danger' }
])

const pendingPayments = ref([
  { no: 'PAY20240101', payee: '供应商A', amount: 50000 },
  { no: 'PAY20240102', payee: '张三', amount: 3500 },
  { no: 'PAY20240103', payee: '供应商B', amount: 120000 }
])

const recentPurchases = ref([
  { no: 'PO20240101', supplier: '供应商A', status: '待发货' },
  { no: 'PO20240102', supplier: '供应商B', status: '已完成' },
  { no: 'PO20240103', supplier: '供应商C', status: '处理中' }
])

const getStatusType = (status) => {
  const map = {
    '待发货': 'warning',
    '已完成': 'success',
    '处理中': 'primary'
  }
  return map[status] || 'info'
}

const goToPayment = () => {
  router.push('/payment')
}

const goToPurchase = () => {
  router.push('/purchase')
}
</script>

<style scoped>
.dashboard {
  padding: 0;
}

.dashboard-cards {
  margin-bottom: 20px;
}

.stat-card {
  height: 100%;
}

.stat-footer {
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #909399;
}

.stat-change {
  display: flex;
  align-items: center;
  font-weight: bold;
}

.stat-change.positive {
  color: #67c23a;
}

.stat-change.negative {
  color: #f56c6c;
}

.dashboard-content {
  margin-bottom: 20px;
}

.dashboard-tables {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-container {
  height: 300px;
}

.chart-placeholder {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f7fa;
  color: #909399;
  border-radius: 4px;
}
</style>
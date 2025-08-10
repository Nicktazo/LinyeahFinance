<template>
  <div class="payment-detail">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>付款单详情</span>
          <el-button type="primary" @click="handleEdit">编辑</el-button>
        </div>
      </template>
      
      <el-descriptions :column="2" border>
        <el-descriptions-item label="付款单号">PAY202401001</el-descriptions-item>
        <el-descriptions-item label="付款类型">采购付款</el-descriptions-item>
        <el-descriptions-item label="收款方">北京供应商科技有限公司</el-descriptions-item>
        <el-descriptions-item label="付款金额">¥50,000.00</el-descriptions-item>
        <el-descriptions-item label="申请日期">2024-01-15</el-descriptions-item>
        <el-descriptions-item label="付款日期">2024-01-20</el-descriptions-item>
        <el-descriptions-item label="开户银行">中国工商银行</el-descriptions-item>
        <el-descriptions-item label="银行账号">1234567890123456</el-descriptions-item>
        <el-descriptions-item label="申请人">张三</el-descriptions-item>
        <el-descriptions-item label="审批人">李四</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag type="warning">待审批</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">2024-01-15 10:30:00</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">
          用于采购原材料的付款申请
        </el-descriptions-item>
      </el-descriptions>
      
      <div class="detail-actions">
        <el-button type="success" @click="handleApprove">审批通过</el-button>
        <el-button type="danger" @click="handleReject">审批拒绝</el-button>
        <el-button @click="handleBack">返回</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()
const route = useRoute()

const handleEdit = () => {
  router.push(`/payment/${route.params.id}/edit`)
}

const handleApprove = () => {
  ElMessageBox.confirm('确认审批通过该付款单？', '提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('审批成功')
  })
}

const handleReject = () => {
  ElMessageBox.confirm('确认拒绝该付款单？', '提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('已拒绝')
  })
}

const handleBack = () => {
  router.back()
}
</script>

<style scoped>
.payment-detail {
  padding: 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.detail-actions {
  margin-top: 20px;
  text-align: center;
}
</style>
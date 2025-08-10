<template>
  <div class="payment-list">
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="付款状态">
          <el-select v-model="searchForm.status" placeholder="全部" clearable>
            <el-option label="待审批" value="pending" />
            <el-option label="已审批" value="approved" />
            <el-option label="已付款" value="paid" />
            <el-option label="已拒绝" value="rejected" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="付款类型">
          <el-select v-model="searchForm.type" placeholder="全部" clearable>
            <el-option label="采购付款" value="purchase" />
            <el-option label="费用报销" value="expense" />
            <el-option label="工资薪酬" value="salary" />
            <el-option label="其他付款" value="other" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="日期范围">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="单号/收款方" clearable />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
          <el-button :icon="Refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card>
      <template #header>
        <div class="card-header">
          <span>付款单列表</span>
          <div>
            <el-button type="success" :icon="Download" @click="handleExport">导出Excel</el-button>
            <el-button type="primary" :icon="Plus" @click="handleCreate">新建付款单</el-button>
          </div>
        </div>
      </template>
      
      <el-table 
        :data="tableData" 
        style="width: 100%" 
        v-loading="loading"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="no" label="付款单号" width="150" />
        <el-table-column prop="type" label="付款类型" width="100">
          <template #default="scope">
            <el-tag size="small">{{ getTypeLabel(scope.row.type) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="payee" label="收款方" min-width="150" />
        <el-table-column prop="amount" label="金额" width="120" align="right">
          <template #default="scope">
            ¥{{ scope.row.amount.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="applyDate" label="申请日期" width="110" />
        <el-table-column prop="status" label="状态" width="90">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)" size="small">
              {{ getStatusLabel(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="applicant" label="申请人" width="90" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="scope">
            <el-button type="primary" link size="small" @click="handleView(scope.row)">查看</el-button>
            <el-button type="primary" link size="small" @click="handleEdit(scope.row)" 
              v-if="scope.row.status === 'pending'">编辑</el-button>
            <el-button type="success" link size="small" @click="handleApprove(scope.row)"
              v-if="scope.row.status === 'pending'">审批</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(scope.row)"
              v-if="scope.row.status === 'pending'">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="margin-top: 20px"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Refresh, Plus, Download } from '@element-plus/icons-vue'
import { exportToExcel } from '../../utils/export'

const router = useRouter()
const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(50)
const multipleSelection = ref([])

const searchForm = reactive({
  status: '',
  type: '',
  dateRange: [],
  keyword: ''
})

const tableData = ref([
  { id: 1, no: 'PAY202401001', type: 'purchase', payee: '北京供应商科技有限公司', amount: 50000, applyDate: '2024-01-15', status: 'pending', applicant: '张三' },
  { id: 2, no: 'PAY202401002', type: 'expense', payee: '李四', amount: 3500, applyDate: '2024-01-14', status: 'approved', applicant: '李四' },
  { id: 3, no: 'PAY202401003', type: 'salary', payee: '全体员工', amount: 280000, applyDate: '2024-01-10', status: 'paid', applicant: '人事部' },
  { id: 4, no: 'PAY202401004', type: 'purchase', payee: '上海物流有限公司', amount: 120000, applyDate: '2024-01-08', status: 'paid', applicant: '王五' },
  { id: 5, no: 'PAY202401005', type: 'other', payee: '物业管理公司', amount: 45000, applyDate: '2024-01-05', status: 'rejected', applicant: '赵六' }
])

const getTypeLabel = (type) => {
  const map = {
    purchase: '采购付款',
    expense: '费用报销',
    salary: '工资薪酬',
    other: '其他付款'
  }
  return map[type] || type
}

const getStatusLabel = (status) => {
  const map = {
    pending: '待审批',
    approved: '已审批',
    paid: '已付款',
    rejected: '已拒绝'
  }
  return map[status] || status
}

const getStatusType = (status) => {
  const map = {
    pending: 'warning',
    approved: 'primary',
    paid: 'success',
    rejected: 'danger'
  }
  return map[status] || 'info'
}

const handleSearch = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    ElMessage.success('搜索完成')
  }, 1000)
}

const handleReset = () => {
  searchForm.status = ''
  searchForm.type = ''
  searchForm.dateRange = []
  searchForm.keyword = ''
  handleSearch()
}

const handleCreate = () => {
  router.push('/payment/create')
}

const handleView = (row) => {
  router.push(`/payment/${row.id}`)
}

const handleEdit = (row) => {
  router.push(`/payment/${row.id}/edit`)
}

const handleApprove = (row) => {
  ElMessageBox.confirm('确认审批该付款单？', '提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('审批成功')
  })
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确认删除该付款单？', '提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  })
}

const handleExport = () => {
  const data = tableData.value.map(item => ({
    付款单号: item.no,
    付款类型: getTypeLabel(item.type),
    收款方: item.payee,
    金额: item.amount,
    申请日期: item.applyDate,
    状态: getStatusLabel(item.status),
    申请人: item.applicant
  }))
  exportToExcel(data, '付款单列表.xlsx')
  ElMessage.success('导出成功')
}

const handleSelectionChange = (val) => {
  multipleSelection.value = val
}

const handleSizeChange = (val) => {
  pageSize.value = val
  handleSearch()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  handleSearch()
}

onMounted(() => {
  handleSearch()
})
</script>

<style scoped>
.payment-list {
  padding: 0;
}

.search-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
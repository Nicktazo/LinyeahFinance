<template>
  <div class="supplier-list">
    <div class="filter-section">
      <el-row :gutter="15">
        <el-col :span="4">
          <el-input 
            v-model="filterForm.supplierCode" 
            placeholder="供应商编号"
            clearable
          />
        </el-col>
        <el-col :span="4">
          <el-input 
            v-model="filterForm.supplierName" 
            placeholder="供应商名称"
            clearable
          />
        </el-col>
        <el-col :span="4">
          <el-select 
            v-model="filterForm.mainProduct" 
            placeholder="主要商品"
            clearable
            style="width: 100%"
          >
            <el-option label="全部" value="" />
            <el-option label="服务器" value="服务器" />
            <el-option label="软件" value="软件" />
            <el-option label="办公用品" value="办公用品" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-col>
        <el-col :span="4">
          <el-select 
            v-model="filterForm.status" 
            placeholder="启用状态"
            clearable
            style="width: 100%"
          >
            <el-option label="全部" value="" />
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
          </el-select>
        </el-col>
        <el-col :span="8" style="text-align: right;">
          <div class="filter-buttons">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </div>
        </el-col>
      </el-row>
    </div>

    <div class="table-header">
      <div class="table-title">
        <span>供应商管理列表</span>
        <el-checkbox v-model="showOnlyActive" @change="handleSearch" style="margin-left: 20px;">
          仅看启用
        </el-checkbox>
      </div>
      <div class="table-actions">
        <el-button @click="handleExport" icon="Download">导出数据</el-button>
        <el-button type="primary" @click="handleAdd">新建</el-button>
      </div>
    </div>

    <el-table 
      :data="tableData" 
      v-loading="loading"
      style="width: 100%"
      :header-cell-style="{ background: '#f5f7fa', color: '#606266' }"
    >
      <el-table-column type="index" label="序号" width="55" fixed />
      <el-table-column prop="supplierCode" label="供应商编号" min-width="130" width="130" sortable show-overflow-tooltip />
      <el-table-column prop="supplierName" label="供应商名称" min-width="220" show-overflow-tooltip sortable />
      <el-table-column prop="mainProduct" label="主要商品" min-width="110" width="110" sortable />
      <el-table-column prop="contactName" label="联系人" min-width="90" width="90" sortable />
      <el-table-column prop="contactPhone" label="联系电话" min-width="120" width="120" show-overflow-tooltip />
      <el-table-column prop="status" label="状态" width="90" align="center" sortable>
        <template #default="scope">
          <el-switch
            v-model="scope.row.status"
            active-value="启用"
            inactive-value="停用"
            @change="handleStatusChange(scope.row)"
            size="small"
          />
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="scope">
          <div class="table-actions-cell">
            <el-button link type="primary" size="small" @click="handleDetail(scope.row)">详情</el-button>
            <el-divider direction="vertical" />
            <el-button link type="primary" size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-divider direction="vertical" />
            <el-button link type="primary" size="small" @click="handleProduct(scope.row)">产品</el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination-container">
      <el-pagination
        v-model:current-page="pagination.currentPage"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[30, 50, 100]"
        :total="pagination.total"
        :background="true"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handlePageChange"
      />
    </div>

    <SupplierForm 
      v-model="dialogVisible" 
      :supplier="currentSupplier"
      @success="handleFormSuccess"
    />

    <SupplierProduct
      v-model="productDialogVisible"
      :supplier="currentSupplier"
    />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Download } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import SupplierForm from './SupplierForm.vue'
import SupplierProduct from './SupplierProduct.vue'
import { getSupplierList, exportSuppliers } from '../../api/supplier'
import * as XLSX from 'xlsx'

const router = useRouter()
const loading = ref(false)
const dialogVisible = ref(false)
const productDialogVisible = ref(false)
const currentSupplier = ref(null)
const showOnlyActive = ref(false)

const filterForm = reactive({
  supplierCode: '',
  supplierName: '',
  mainProduct: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

const tableData = ref([])

const handleSearch = async () => {
  loading.value = true
  try {
    // 构建查询参数
    const params = {
      supplierName: filterForm.supplierName,
      supplierType: filterForm.supplierType || ''
    }
    
    // 调用API获取供应商列表
    const response = await getSupplierList(params)
    
    if (response.code === 0) {
      let suppliers = response.data || []
      
      // 根据筛选条件过滤数据
      if (filterForm.supplierCode) {
        suppliers = suppliers.filter(item => 
          item.supplierCode.toLowerCase().includes(filterForm.supplierCode.toLowerCase())
        )
      }
      
      if (filterForm.mainProduct) {
        suppliers = suppliers.filter(item => 
          item.mainProduct === filterForm.mainProduct
        )
      }
      
      if (filterForm.status || showOnlyActive.value) {
        const targetStatus = filterForm.status || (showOnlyActive.value ? '启用' : '')
        if (targetStatus) {
          suppliers = suppliers.filter(item => item.status === targetStatus)
        }
      }
      
      // 分页处理
      pagination.total = suppliers.length
      const start = (pagination.currentPage - 1) * pagination.pageSize
      const end = start + pagination.pageSize
      tableData.value = suppliers.slice(start, end)
      
    } else {
      ElMessage.error('获取供应商列表失败')
    }
  } catch (error) {
    console.error('获取供应商列表失败:', error)
    
    // 如果是Token过期，跳转到登录页
    if (error.message === 'Token已过期') {
      ElMessage.error('登录已过期，请重新登录')
      router.push('/login')
      return
    }
    
    // 如果API调用失败，使用模拟数据
    ElMessage.warning('无法连接到后端服务，显示模拟数据')
    tableData.value = [
      {
        id: 1,
        supplierCode: 'GY2802',
        supplierName: '上海左主商务咨询有限公司',
        mainProduct: '服务器',
        contactName: '刘彦',
        contactPhone: '各元KKLLLSS',
        status: '启用'
      },
      {
        id: 2,
        supplierCode: 'GY2801',
        supplierName: '上海大陆教育科技有限公司',
        mainProduct: '服务器',
        contactName: '靓元',
        contactPhone: '4000829866',
        status: '启用'
      },
      {
        id: 3,
        supplierCode: 'GY2799',
        supplierName: '北京易成时代科技有限公司',
        mainProduct: '软件',
        contactName: '靓元',
        contactPhone: '各元KKKAAAA',
        status: '启用'
      }
    ]
    pagination.total = tableData.value.length
  } finally {
    loading.value = false
  }
}

const handleReset = () => {
  filterForm.supplierCode = ''
  filterForm.supplierName = ''
  filterForm.mainProduct = ''
  filterForm.status = ''
  showOnlyActive.value = false
  handleSearch()
}

const handleStatusChange = (row) => {
  ElMessage.success(`${row.supplierName} 状态已更新为 ${row.status}`)
}

const handleAdd = () => {
  currentSupplier.value = null
  dialogVisible.value = true
}

const handleEdit = (row) => {
  currentSupplier.value = { ...row }
  dialogVisible.value = true
}

const handleDetail = (row) => {
  currentSupplier.value = { ...row }
  ElMessage.info('查看供应商详情：' + row.supplierName)
}

const handleProduct = (row) => {
  currentSupplier.value = { ...row }
  productDialogVisible.value = true
}

const handleFormSuccess = () => {
  handleSearch()
}

const handleSizeChange = (val) => {
  pagination.pageSize = val
  handleSearch()
}

const handlePageChange = (val) => {
  pagination.currentPage = val
  handleSearch()
}

const handleImport = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.xlsx,.xls'
  input.onchange = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const workbook = XLSX.read(event.target.result, { type: 'binary' })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(worksheet)
        
        // 转换数据格式
        const suppliers = jsonData.map(row => ({
          supplierCode: row['供应商编号'] || '',
          supplierName: row['供应商名称'] || '',
          mainProduct: row['主要商品'] || '',
          contactName: row['联系人姓名'] || '',
          contactPhone: row['联系人手机'] || '',
          status: row['状态'] || '启用',
          supplierType: row['供应商类别'] || '',
          settlementMethod: row['结算方式'] || '',
          address: row['地址'] || '',
          accountName: row['收款单位户名'] || '',
          accountNumber: row['收款单位账号'] || '',
          taxNumber: row['收款单位税号'] || '',
          bankName: row['收款单位开户行'] || ''
        }))
        
        // 这里可以调用API批量导入
        ElMessage.success(`成功导入 ${suppliers.length} 条供应商数据`)
        handleSearch()
      } catch (error) {
        ElMessage.error('导入失败：' + error.message)
      }
    }
    reader.readAsBinaryString(file)
  }
  input.click()
}

const handleExport = () => {
  // 准备导出数据
  const exportData = tableData.value.map(item => ({
    '供应商编号': item.supplierCode,
    '供应商名称': item.supplierName,
    '主要商品': item.mainProduct,
    '联系人姓名': item.contactName,
    '联系人手机': item.contactPhone,
    '状态': item.status,
    '供应商类别': item.supplierType || '',
    '结算方式': item.settlementMethod || '',
    '地址': item.address || ''
  }))
  
  // 创建工作簿
  const ws = XLSX.utils.json_to_sheet(exportData)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '供应商列表')
  
  // 导出文件
  const fileName = `供应商列表_${new Date().toLocaleDateString()}.xlsx`
  XLSX.writeFile(wb, fileName)
  ElMessage.success('导出成功')
}

onMounted(() => {
  // 页面加载时获取供应商列表
  handleSearch()
})
</script>

<style scoped>
.supplier-list {
  padding: 0;
  background: #fff;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.filter-section {
  padding: 20px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: #fff;
}

.table-title {
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.filter-buttons {
  display: inline-flex;
  gap: 12px;
}

.table-actions {
  display: flex;
  gap: 12px;
}

.table-actions-cell {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0;
}

.table-actions-cell .el-button {
  padding: 2px 8px;
}

.table-actions-cell .el-divider--vertical {
  height: 14px;
  margin: 0 8px;
  border-left-color: #dcdfe6;
}

.pagination-container {
  padding: 20px;
  display: flex;
  justify-content: center;
  background: #fff;
  border-top: 1px solid #ebeef5;
}

:deep(.el-table) {
  border: none;
}

:deep(.el-table th) {
  font-weight: 500;
}

:deep(.el-table .el-button--text) {
  padding: 0 8px;
}

:deep(.el-button) {
  padding: 8px 20px;
  font-size: 14px;
  border-radius: 6px;
  font-weight: 400;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

:deep(.el-button--primary) {
  background: linear-gradient(180deg, #0071e3 0%, #0066d6 100%);
  border-color: #0071e3;
  color: #fff;
  padding: 8px 24px;
}

:deep(.el-button--primary:hover) {
  background: linear-gradient(180deg, #0077ed 0%, #0071e3 100%);
  border-color: #0077ed;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.3);
}

:deep(.el-button--primary:active) {
  background: linear-gradient(180deg, #006edb 0%, #0066d6 100%);
  border-color: #006edb;
  transform: translateY(0);
}

:deep(.el-button--default) {
  background: #fff;
  border-color: #d2d2d7;
  color: #1d1d1f;
  padding: 8px 20px;
}

:deep(.el-button--default:hover) {
  background: #f5f5f7;
  border-color: #c7c7cc;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

:deep(.el-button--success) {
  background: linear-gradient(180deg, #34c759 0%, #30b350 100%);
  border-color: #34c759;
  color: #fff;
  padding: 8px 24px;
}

:deep(.el-button--success:hover) {
  background: linear-gradient(180deg, #3ed760 0%, #34c759 100%);
  border-color: #3ed760;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(52, 199, 89, 0.3);
}

:deep(.el-button[icon]) {
  padding-left: 16px;
}

:deep(.el-button .el-icon) {
  margin-right: 6px;
}
</style>
<template>
  <el-dialog
    v-model="dialogVisible"
    title="供应商产品管理"
    width="75%"
    :before-close="handleClose"
    class="product-dialog"
    :close-on-click-modal="false"
    :append-to-body="true"
    top="8vh"
  >
    <div class="dialog-body">
      <div class="form-section">
        <div class="section-header">基本信息</div>
        <div class="info-content">
          <el-row :gutter="20">
            <el-col :span="8">
              <div class="info-item">
                <span class="info-label">供应商：</span>
                <el-select 
                  v-model="selectedSupplierId" 
                  placeholder="请选择供应商"
                  style="width: 300px"
                  @change="handleSupplierChange"
                >
                  <el-option 
                    v-for="item in supplierList" 
                    :key="item.id"
                    :label="`${item.supplierCode} - ${item.supplierName}`"
                    :value="item.id"
                  />
                </el-select>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="info-item">
                <span class="info-label">企业税号：</span>
                <span>{{ selectedSupplier?.taxNumber || '-' }}</span>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="info-item">
                <span class="info-label">企业电话：</span>
                <span>{{ selectedSupplier?.contactPhone || '-' }}</span>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>

      <div class="form-section">
        <div class="section-header">
          <span>产品明细</span>
          <div class="header-actions">
            <el-button size="small" type="primary" @click="handleAddRow" icon="Plus">添加明细</el-button>
            <el-button size="small" @click="handleBatchAdd">批量添加</el-button>
          </div>
        </div>

        <div class="table-container">
          <el-table 
            :data="productData" 
            style="width: 100%"
            :header-cell-style="{ background: '#f5f7fa', color: '#606266' }"
          >
            <el-table-column type="index" label="序号" width="60" />
            
            <el-table-column label="物料名称" min-width="150">
              <template #default="scope">
                <el-input 
                  v-model="scope.row.materialName" 
                  placeholder="请输入"
                  size="small"
                />
              </template>
            </el-table-column>
            
            <el-table-column label="物料编码" width="120">
              <template #default="scope">
                <el-input 
                  v-model="scope.row.materialCode" 
                  placeholder="请输入"
                  size="small"
                />
              </template>
            </el-table-column>
            
            <el-table-column label="物料类别" width="120">
              <template #default="scope">
                <el-select 
                  v-model="scope.row.materialType" 
                  placeholder="请选择"
                  size="small"
                  style="width: 100%"
                >
                  <el-option label="原材料" value="原材料" />
                  <el-option label="半成品" value="半成品" />
                  <el-option label="成品" value="成品" />
                  <el-option label="辅料" value="辅料" />
                </el-select>
              </template>
            </el-table-column>
            
            <el-table-column label="规格型号" width="120">
              <template #default="scope">
                <el-input 
                  v-model="scope.row.specification" 
                  placeholder="请输入"
                  size="small"
                />
              </template>
            </el-table-column>
            
            <el-table-column label="单位" width="80">
              <template #default="scope">
                <el-select 
                  v-model="scope.row.unit" 
                  placeholder="选择"
                  size="small"
                  style="width: 100%"
                >
                  <el-option label="个" value="个" />
                  <el-option label="件" value="件" />
                  <el-option label="包" value="包" />
                  <el-option label="箱" value="箱" />
                  <el-option label="千克" value="千克" />
                </el-select>
              </template>
            </el-table-column>
            
            <el-table-column label="参考单价" width="100">
              <template #default="scope">
                <el-input 
                  v-model.number="scope.row.referencePrice" 
                  placeholder="0.00"
                  type="number"
                  step="0.01"
                  size="small"
                />
              </template>
            </el-table-column>
            
            <el-table-column label="税率(%)" width="90">
              <template #default="scope">
                <el-input 
                  v-model.number="scope.row.taxRate" 
                  placeholder="13"
                  type="number"
                  size="small"
                />
              </template>
            </el-table-column>
            
            <el-table-column label="备注" min-width="150">
              <template #default="scope">
                <el-input 
                  v-model="scope.row.remark" 
                  placeholder="请输入"
                  size="small"
                />
              </template>
            </el-table-column>
            
            <el-table-column label="操作" width="80" fixed="right">
              <template #default="scope">
                <el-button 
                  link
                  type="danger"
                  size="small"
                  @click="handleDeleteRow(scope.$index)"
                >
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          
          <div class="add-row-btn">
            <el-button link type="primary" @click="handleAddRow" icon="Plus">
              添加明细
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Shop } from '@element-plus/icons-vue'

const props = defineProps({
  modelValue: Boolean,
  supplier: Object
})

const emit = defineEmits(['update:modelValue'])

const dialogVisible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const selectedSupplierId = ref('')
const selectedSupplier = computed(() => 
  supplierList.value.find(s => s.id === selectedSupplierId.value)
)

const supplierList = ref([
  {
    id: 1,
    supplierCode: 'GY2802',
    supplierName: '上海左主商务咨询有限公司',
    taxNumber: '91310120MA1HYGQJ48',
    contactPhone: '15801922663'
  },
  {
    id: 2,
    supplierCode: 'GY2801',
    supplierName: '上海大陆教育科技有限公司',
    taxNumber: '91310120MA1HYGQJ48',
    contactPhone: '4000829866'
  },
  {
    id: 3,
    supplierCode: 'GY2799',
    supplierName: '北京易成时代科技有限公司',
    taxNumber: '91310120MA1HYGQJ48',
    contactPhone: '13800138000'
  }
])

const productData = ref([
  {
    materialName: '',
    materialCode: '',
    materialType: '',
    specification: '',
    unit: '',
    referencePrice: 0,
    taxRate: 13,
    remark: ''
  }
])

watch(() => props.supplier, (newVal) => {
  if (newVal) {
    selectedSupplierId.value = newVal.id
  }
}, { immediate: true })

const handleSupplierChange = () => {
  // 切换供应商时可以加载该供应商的产品数据
  ElMessage.info('已切换供应商')
}

const handleAddRow = () => {
  productData.value.push({
    materialName: '',
    materialCode: '',
    materialType: '',
    specification: '',
    unit: '',
    referencePrice: 0,
    taxRate: 13,
    remark: ''
  })
}

const handleBatchAdd = () => {
  for (let i = 0; i < 5; i++) {
    handleAddRow()
  }
  ElMessage.info('已添加5行')
}

const handleDeleteRow = (index) => {
  if (productData.value.length > 1) {
    productData.value.splice(index, 1)
  } else {
    ElMessage.warning('至少保留一行数据')
  }
}

const handleSave = () => {
  // 验证数据
  const hasEmptyMaterial = productData.value.some(item => !item.materialName)
  if (hasEmptyMaterial) {
    ElMessage.warning('请填写物料名称')
    return
  }
  
  ElMessage.success('保存成功')
  // 这里可以调用API保存数据
}

const handleClose = () => {
  dialogVisible.value = false
}
</script>

<style scoped>
.product-dialog {
  border-radius: 8px;
}

:deep(.el-dialog) {
  border-radius: 8px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  max-width: 1400px;
}

.dialog-body {
  height: calc(75vh - 120px);
  max-height: 650px;
  min-height: 450px;
  overflow-y: auto;
  padding: 0;
}

.dialog-body::-webkit-scrollbar {
  width: 6px;
}

.dialog-body::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.dialog-body::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.dialog-body::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

.form-section {
  background: #fff;
  border-radius: 6px;
  margin-bottom: 12px;
  border: 1px solid #e8e8e8;
}

.section-header {
  background: linear-gradient(to bottom, #fafafa, #f5f5f5);
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  color: #333;
  border-bottom: 1px solid #e8e8e8;
  border-radius: 6px 6px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.info-content {
  padding: 16px;
}

.info-item {
  display: flex;
  align-items: center;
  height: 32px;
}

.info-label {
  color: #555;
  font-size: 13px;
  margin-right: 8px;
  min-width: 70px;
}

.table-container {
  padding: 0;
  border-radius: 0 0 6px 6px;
  overflow: hidden;
}

.add-row-btn {
  padding: 8px 16px;
  border-top: 1px solid #ebeef5;
  text-align: center;
  background: #fafafa;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

:deep(.el-dialog__header) {
  padding: 16px 20px;
  border-bottom: 1px solid #e8e8e8;
  background: linear-gradient(to bottom, #fafafa, #f5f5f5);
  border-radius: 8px 8px 0 0;
}

:deep(.el-dialog__title) {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

:deep(.el-dialog__body) {
  padding: 16px;
  background: #f5f5f5;
}

:deep(.el-dialog__footer) {
  padding: 12px 20px;
  border-top: 1px solid #e8e8e8;
  background: #fafafa;
  border-radius: 0 0 8px 8px;
}

:deep(.el-table) {
  border: none;
  font-size: 13px;
}

:deep(.el-table th) {
  font-weight: 500;
  font-size: 13px;
  padding: 10px 0;
}

:deep(.el-table td) {
  padding: 8px 0;
}

:deep(.el-table .el-input__inner) {
  padding: 4px 8px;
  font-size: 13px;
  height: 28px;
  line-height: 28px;
}

:deep(.el-table .el-select) {
  width: 100%;
}

:deep(.el-table .el-select .el-input__inner) {
  height: 28px;
  line-height: 28px;
}

:deep(.el-button) {
  font-size: 13px;
  border-radius: 6px;
  padding: 6px 20px;
  font-weight: 400;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

:deep(.el-button--small) {
  padding: 4px 14px;
  font-size: 12px;
}

:deep(.el-button--default) {
  background: #fff;
  border-color: #d2d2d7;
  color: #1d1d1f;
}

:deep(.el-button--default:hover) {
  background: #f5f5f7;
  border-color: #c7c7cc;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

:deep(.el-button--primary) {
  background: linear-gradient(180deg, #0071e3 0%, #0066d6 100%);
  border-color: #0071e3;
  color: #fff;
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

:deep(.el-button[type="button"]:not(.el-button--primary):not(.el-button--success):not(.el-button--warning):not(.el-button--danger):not(.el-button--info)) {
  background: #fff;
  border-color: #d2d2d7;
  color: #1d1d1f;
}

:deep(.el-button[type="button"]:not(.el-button--primary):not(.el-button--success):not(.el-button--warning):not(.el-button--danger):not(.el-button--info):hover) {
  background: #f5f5f7;
  border-color: #c7c7cc;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

:deep(.el-select-dropdown__item) {
  font-size: 13px;
  padding: 0 12px;
  height: 32px;
  line-height: 32px;
}
</style>
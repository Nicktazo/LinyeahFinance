<template>
  <el-dialog
    v-model="dialogVisible"
    :title="isEdit ? '编辑供应商' : '新增供应商'"
    width="960px"
    :before-close="handleClose"
    class="supplier-dialog"
    :close-on-click-modal="false"
    :append-to-body="true"
    top="8vh"
  >
    <div class="dialog-body">
      <div class="form-section">
        <div class="section-header">基本信息</div>
        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-width="110px"
          class="supplier-form"
        >
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="供应商编号" prop="supplierCode">
                <el-input 
                  v-model="form.supplierCode" 
                  placeholder="自动生成"
                  :disabled="true"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="供应商名称" prop="supplierName">
                <el-input 
                  v-model="form.supplierName" 
                  placeholder="请输入供应商名称"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="主要商品" prop="mainProduct">
                <el-select 
                  v-model="form.mainProduct" 
                  placeholder="请选择"
                  style="width: 100%"
                >
                  <el-option label="服务器" value="服务器" />
                  <el-option label="软件" value="软件" />
                  <el-option label="办公用品" value="办公用品" />
                  <el-option label="原材料" value="原材料" />
                  <el-option label="其他" value="其他" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="供应商类别" prop="supplierType">
                <el-select 
                  v-model="form.supplierType" 
                  placeholder="请选择"
                  style="width: 100%"
                >
                  <el-option label="生产商" value="生产商" />
                  <el-option label="经销商" value="经销商" />
                  <el-option label="服务商" value="服务商" />
                  <el-option label="其他" value="其他" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="结算方式" prop="settlementMethod">
                <el-select 
                  v-model="form.settlementMethod" 
                  placeholder="请选择"
                  style="width: 100%"
                >
                  <el-option label="现金" value="现金" />
                  <el-option label="转账" value="转账" />
                  <el-option label="支票" value="支票" />
                  <el-option label="月结" value="月结" />
                  <el-option label="季结" value="季结" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="启用状态" prop="status">
                <el-switch
                  v-model="form.status"
                  active-value="启用"
                  inactive-value="停用"
                  active-text="启用"
                  inactive-text="停用"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-header">联系信息</div>
        <el-form
          :model="form"
          label-width="110px"
          class="supplier-form"
        >
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="联系人姓名" prop="contactName">
                <el-input 
                  v-model="form.contactName" 
                  placeholder="请输入"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="联系人手机" prop="contactPhone">
                <el-input 
                  v-model="form.contactPhone" 
                  placeholder="请输入"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="联系人邮箱" prop="contactEmail">
                <el-input 
                  v-model="form.contactEmail" 
                  placeholder="请输入"
                />
              </el-form-item>
            </el-col>
          </el-row>
          
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="详细地址" prop="address">
                <el-input 
                  v-model="form.address" 
                  placeholder="请输入详细地址"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-header">财务信息</div>
        <el-form
          :model="form"
          label-width="110px"
          class="supplier-form"
        >
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="收款户名" prop="accountName">
                <el-input 
                  v-model="form.accountName" 
                  placeholder="请输入"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="银行账号" prop="accountNumber">
                <el-input 
                  v-model="form.accountNumber" 
                  placeholder="请输入"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="开户银行" prop="bankName">
                <el-input 
                  v-model="form.bankName" 
                  placeholder="请输入"
                />
              </el-form-item>
            </el-col>
          </el-row>
          
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="税号" prop="taxNumber">
                <el-input 
                  v-model="form.taxNumber" 
                  placeholder="请输入"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="信用额度" prop="creditLimit">
                <el-input 
                  v-model="form.creditLimit" 
                  placeholder="请输入"
                  type="number"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="账期" prop="paymentTerm">
                <el-input 
                  v-model="form.paymentTerm" 
                  placeholder="请输入"
                  type="number"
                >
                  <template #append>天</template>
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  modelValue: Boolean,
  supplier: Object
})

const emit = defineEmits(['update:modelValue', 'success'])

const dialogVisible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const isEdit = computed(() => !!props.supplier?.id)

const formRef = ref()
const form = reactive({
  supplierCode: '',
  supplierName: '',
  mainProduct: '',
  supplierType: '',
  settlementMethod: '',
  status: '启用',
  contactName: '',
  contactPhone: '',
  contactEmail: '',
  address: '',
  accountName: '',
  accountNumber: '',
  taxNumber: '',
  bankName: '',
  creditLimit: '',
  paymentTerm: ''
})

const rules = {
  supplierCode: [
    { required: true, message: '请输入供应商编号', trigger: 'blur' }
  ],
  supplierName: [
    { required: true, message: '请输入供应商名称', trigger: 'blur' }
  ],
  mainProduct: [
    { required: true, message: '请选择主要商品', trigger: 'change' }
  ],
  contactName: [
    { required: true, message: '请输入联系人姓名', trigger: 'blur' }
  ],
  contactPhone: [
    { required: true, message: '请输入联系人手机', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
  ]
}

watch(() => props.supplier, (newVal) => {
  if (newVal) {
    Object.assign(form, newVal)
  } else {
    // 新增时生成供应商编号
    form.supplierCode = 'GY' + new Date().getTime().toString().slice(-4)
    form.supplierName = ''
    form.mainProduct = ''
    form.supplierType = ''
    form.settlementMethod = ''
    form.status = '启用'
    form.contactName = ''
    form.contactPhone = ''
    form.contactEmail = ''
    form.address = ''
    form.accountName = ''
    form.accountNumber = ''
    form.taxNumber = ''
    form.bankName = ''
    form.creditLimit = ''
    form.paymentTerm = ''
  }
}, { immediate: true })

const handleClose = () => {
  formRef.value?.resetFields()
  dialogVisible.value = false
}

const handleSubmit = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return

  // 模拟API调用
  setTimeout(() => {
    ElMessage.success(isEdit.value ? '供应商更新成功' : '供应商添加成功')
    emit('success')
    handleClose()
  }, 500)
}
</script>

<style scoped>
.supplier-dialog {
  border-radius: 8px;
}

:deep(.el-dialog) {
  border-radius: 8px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.dialog-body {
  height: calc(75vh - 120px);
  max-height: 620px;
  min-height: 400px;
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
  padding: 0;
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
}

.supplier-form {
  padding: 16px;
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

:deep(.el-form-item) {
  margin-bottom: 16px;
}

:deep(.el-form-item__label) {
  font-size: 13px;
  color: #555;
  font-weight: normal;
}

:deep(.el-input__inner) {
  font-size: 13px;
  border-radius: 4px;
}

:deep(.el-select) {
  font-size: 13px;
}

:deep(.el-button) {
  font-size: 13px;
  border-radius: 6px;
  padding: 6px 20px;
  font-weight: 400;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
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
</style>
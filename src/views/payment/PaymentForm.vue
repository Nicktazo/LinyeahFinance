<template>
  <div class="payment-form">
    <el-card>
      <template #header>
        <span>{{ isEdit ? '编辑付款单' : '新建付款单' }}</span>
      </template>
      
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="付款类型" prop="type">
              <el-select v-model="form.type" placeholder="请选择付款类型">
                <el-option label="采购付款" value="purchase" />
                <el-option label="费用报销" value="expense" />
                <el-option label="工资薪酬" value="salary" />
                <el-option label="其他付款" value="other" />
              </el-select>
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="收款方" prop="payee">
              <el-input v-model="form.payee" placeholder="请输入收款方名称" />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="付款金额" prop="amount">
              <el-input-number v-model="form.amount" :min="0" :precision="2" style="width: 100%" />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="付款日期" prop="date">
              <el-date-picker v-model="form.date" type="date" placeholder="选择日期" style="width: 100%" />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="开户银行">
              <el-input v-model="form.bank" placeholder="请输入开户银行" />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="银行账号">
              <el-input v-model="form.account" placeholder="请输入银行账号" />
            </el-form-item>
          </el-col>
          
          <el-col :span="24">
            <el-form-item label="备注">
              <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注信息" />
            </el-form-item>
          </el-col>
          
          <el-col :span="24">
            <el-form-item label="附件">
              <el-upload
                class="upload-demo"
                action="#"
                :auto-upload="false"
                multiple
              >
                <el-button type="primary">选择文件</el-button>
                <template #tip>
                  <div class="el-upload__tip">支持 PDF、Excel、图片格式</div>
                </template>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">保存</el-button>
          <el-button @click="handleCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const formRef = ref()
const isEdit = ref(!!route.params.id)

const form = reactive({
  type: '',
  payee: '',
  amount: 0,
  date: '',
  bank: '',
  account: '',
  remark: ''
})

const rules = {
  type: [{ required: true, message: '请选择付款类型', trigger: 'change' }],
  payee: [{ required: true, message: '请输入收款方', trigger: 'blur' }],
  amount: [{ required: true, message: '请输入付款金额', trigger: 'blur' }],
  date: [{ required: true, message: '请选择付款日期', trigger: 'change' }]
}

const handleSubmit = async () => {
  const valid = await formRef.value.validate()
  if (valid) {
    ElMessage.success('保存成功')
    router.push('/payment')
  }
}

const handleCancel = () => {
  router.back()
}
</script>

<style scoped>
.payment-form {
  padding: 0;
}
</style>
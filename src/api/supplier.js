import request from './request'
import { useUserStore } from '../stores/useUserStore'

// 获取供应商列表 - 对接后端API
export async function getSupplierList(params) {
  const userStore = useUserStore()
  const token = userStore.token || localStorage.getItem('token')
  
  if (!token) {
    throw new Error('未登录')
  }
  
  const requestData = {
    Token: token,
    SupplerName: params?.supplierName || '',
    SupplerCateCode: params?.supplierType || ''
  }
  
  console.log('发送供应商列表请求:', {
    url: '/PurchaseOut/GetSupplerList',
    method: 'POST',
    data: requestData
  })
  
  try {
    const response = await request({
      url: '/PurchaseOut/GetSupplerList',
      method: 'post',
      data: requestData
    })
    
    console.log('供应商列表响应:', response)
    
    // 检查Token是否过期
    if (response.RespCode === '-1' && (response.RespMsg?.includes('Token') || response.RespMsg?.includes('过期'))) {
      // Token过期，清除本地存储并跳转到登录页
      localStorage.removeItem('token')
      localStorage.removeItem('userInfo')
      throw new Error('Token已过期')
    }
    
    // 处理响应数据，将后端字段映射到前端字段
    if (response.RespCode === '0' || response.Code === 0) {
      const suppliers = response.Result || response.Data || []
      return {
        code: 0,
        data: suppliers.map(item => ({
          id: item.SupplerId || item.Id,
          supplierCode: item.SupplerCode || item.SupplierCode,
          supplierName: item.SupplerName || item.SupplierName,
          mainProduct: item.MainProduct || '',
          contactName: item.ContactName || item.Contact || '',
          contactPhone: item.ContactPhone || item.Phone || '',
          status: item.Enable === 1 ? '启用' : '停用',
          supplierType: item.SupplerCateCode || item.SupplierType || '',
          settlementMethod: item.SettlementMethod || '',
          address: item.Address || '',
          accountName: item.AccountName || '',
          accountNumber: item.AccountNumber || '',
          taxNumber: item.TaxNumber || '',
          bankName: item.BankName || '',
          creditLimit: item.CreditLimit || 0,
          paymentTerm: item.PaymentTerm || 0,
          createTime: item.CreateTime || '',
          updateTime: item.UpdateTime || ''
        })),
        total: suppliers.length
      }
    } else {
      throw new Error(response.RespMsg || response.Message || '获取供应商列表失败')
    }
  } catch (error) {
    console.error('获取供应商列表失败:', error)
    throw error
  }
}

// 获取供应商详情
export function getSupplierDetail(id) {
  return request({
    url: `/supplier/detail/${id}`,
    method: 'get'
  })
}

// 创建供应商
export function createSupplier(data) {
  return request({
    url: '/supplier/create',
    method: 'post',
    data
  })
}

// 更新供应商
export function updateSupplier(id, data) {
  return request({
    url: `/supplier/update/${id}`,
    method: 'put',
    data
  })
}

// 删除供应商
export function deleteSupplier(id) {
  return request({
    url: `/supplier/delete/${id}`,
    method: 'delete'
  })
}

// 启用/停用供应商
export function toggleSupplierStatus(id, status) {
  return request({
    url: `/supplier/status/${id}`,
    method: 'put',
    data: { status }
  })
}

// 获取供应商产品列表
export function getSupplierProducts(supplierId) {
  return request({
    url: `/supplier/products/${supplierId}`,
    method: 'get'
  })
}

// 保存供应商产品
export function saveSupplierProducts(supplierId, products) {
  return request({
    url: `/supplier/products/${supplierId}`,
    method: 'post',
    data: { products }
  })
}

// 导入供应商
export function importSuppliers(file) {
  const formData = new FormData()
  formData.append('file', file)
  return request({
    url: '/supplier/import',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

// 导出供应商
export function exportSuppliers(params) {
  return request({
    url: '/supplier/export',
    method: 'get',
    params,
    responseType: 'blob'
  })
}

// 获取供应商下拉列表（精简数据，用于选择框）
export function getSupplierOptions() {
  return request({
    url: '/supplier/options',
    method: 'get'
  })
}
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'

export function exportToExcel(data, filename = 'export.xlsx') {
  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')
  XLSX.writeFile(wb, filename)
}

export function importFromExcel(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result)
        const workbook = XLSX.read(data, { type: 'array' })
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
        const jsonData = XLSX.utils.sheet_to_json(firstSheet)
        resolve(jsonData)
      } catch (error) {
        reject(error)
      }
    }
    
    reader.onerror = reject
    reader.readAsArrayBuffer(file)
  })
}

export function exportToPDF(content, filename = 'export.pdf') {
  const doc = new jsPDF()
  
  doc.setFontSize(16)
  doc.text(content.title || 'Report', 20, 20)
  
  doc.setFontSize(12)
  let yPosition = 40
  
  if (content.data && Array.isArray(content.data)) {
    content.data.forEach((item, index) => {
      if (yPosition > 250) {
        doc.addPage()
        yPosition = 20
      }
      
      doc.text(`${index + 1}. ${JSON.stringify(item)}`, 20, yPosition)
      yPosition += 10
    })
  }
  
  doc.save(filename)
}
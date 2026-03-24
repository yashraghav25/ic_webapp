import * as xlsx from 'xlsx';
import * as fs from 'fs';

const workbook = xlsx.readFile('c:\\Users\\ragha\\Projects\\ic_webapp\\Integral Cup 2026 — Track & Center Preference Change Request (Responses).xlsx');
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const data = xlsx.utils.sheet_to_json(sheet);

fs.writeFileSync('c:\\Users\\ragha\\Projects\\ic_webapp\\excel_data_head.json', JSON.stringify({
  headers: Object.keys(data[0] || {}),
  firstRow: data[0]
}, null, 2));

console.log('Done writing headers and first row to excel_data_head.json');

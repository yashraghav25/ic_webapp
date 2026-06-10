import * as xlsx from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';

const workbook = xlsx.readFile(path.resolve(__dirname, '../data/Integral Cup 2026 — Track & Center Preference Change Request (Responses).xlsx'));
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const data = xlsx.utils.sheet_to_json(sheet);

fs.writeFileSync(path.resolve(__dirname, '../data/excel_data_head.json'), JSON.stringify({
  headers: Object.keys(data[0] || {}),
  firstRow: data[0]
}, null, 2));

console.log('Done writing headers and first row to data/excel_data_head.json');

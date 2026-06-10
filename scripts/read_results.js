const path = require('path');
const XLSX = require('xlsx');
const fs = require('fs');

try {
  const workbook = XLSX.readFile(path.resolve(__dirname, '../data/TOP400-FINALLY.xlsx'));
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data = XLSX.utils.sheet_to_json(worksheet);

  console.log('Headers:', Object.keys(data[0]));
  console.log('First 3 rows:', JSON.stringify(data.slice(0, 3), null, 2));

  fs.writeFileSync(path.resolve(__dirname, '../public/leaderboard-data.json'), JSON.stringify(data, null, 2));
  console.log('Data saved to public/leaderboard-data.json');
} catch (error) {
  console.error('Error reading excel:', error);
}

const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

const workbookPath = path.resolve(__dirname, '..', 'IT 23 3830 98.xlsx');
if (!fs.existsSync(workbookPath)) {
  console.error('Spreadsheet not found at', workbookPath);
  process.exit(2);
}

const wb = XLSX.readFile(workbookPath);
const sheetName = wb.SheetNames[0];
const ws = wb.Sheets[sheetName];
const json = XLSX.utils.sheet_to_json(ws, { defval: '' });
console.log(JSON.stringify(json, null, 2));

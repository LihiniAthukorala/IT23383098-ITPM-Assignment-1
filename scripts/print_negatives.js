const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

const workbookPath = path.resolve(__dirname, '..', 'IT 23 3830 98.xlsx');
const wb = XLSX.readFile(workbookPath);
const ws = wb.Sheets[wb.SheetNames[0]];
const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });

const neg = rows.filter(r => (r['Note: '] || '').toString().startsWith('Neg_Fun') || (r['Note: '] || '').toString().startsWith('Neg_UI'));
const simplified = neg.map(r => ({
  note: r['Note: '],
  title: r['__EMPTY'] || r['__EMPTY_1'] || '',
  category: r['__EMPTY_1'] || r['__EMPTY_2'] || '',
  input: r['__EMPTY_2'] || '',
  expected_col3: r['__EMPTY_3'] || '',
  expected_col4: r['__EMPTY_4'] || '',
  status: r['__EMPTY_5'] || ''
}));
console.log(JSON.stringify(simplified, null, 2));

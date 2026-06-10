const path = require('path');
const xlsx = require('xlsx');

// read Master list
const wbMaster = xlsx.readFile(path.resolve(__dirname, '../data/Master_Contact_List_IntegralCup.xlsx'));
const wsMaster = wbMaster.Sheets[wbMaster.SheetNames[0]];
const masterData = xlsx.utils.sheet_to_json(wsMaster);

console.log("Master data first 2 rows:");
console.log(masterData.slice(0, 2));
console.log("Master total rows:", masterData.length);

// read centers.xlsx
const wbCenters = xlsx.readFile(path.resolve(__dirname, '../public/centers.xlsx'));
const wsCenters = wbCenters.Sheets[wbCenters.SheetNames[0]];
const centerData = xlsx.utils.sheet_to_json(wsCenters);

console.log("\nCenters data first 2 rows:");
console.log(centerData.slice(0, 2));
console.log("Centers total rows:", centerData.length);

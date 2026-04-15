const fs = require('fs');
const path = require('path');

function readJSON(filePath) {
  const data = fs.readFileSync(path.resolve(filePath), 'utf-8');
  return JSON.parse(data);
}

function writeJSON(filePath, data) {
  fs.writeFileSync(path.resolve(filePath), JSON.stringify(data, null, 2), 'utf-8');
}

module.exports = { readJSON, writeJSON };

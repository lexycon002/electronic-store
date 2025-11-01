import fs from 'fs';

const files = ['./data/dataset1.json', './data/dataset2.json', './data/dataset3.json', './data/dataset4.json'];

let allData = [];

files.forEach((file) => {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  allData = allData.concat(data);
});

fs.writeFileSync('./data/products.json', JSON.stringify(allData, null, 2));

console.log(`✅ Merged ${allData.length} products into data/products.json`);

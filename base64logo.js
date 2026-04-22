const fs = require('fs');
const path = require('path');

const imgPath = path.join(__dirname, 'College logo.jpeg');
try {
  const imgData = fs.readFileSync(imgPath);
  const base64Image = Buffer.from(imgData).toString('base64');
  const dataUri = `data:image/jpeg;base64,${base64Image}`;
  
  const jsContent = `export const logoBase64 = "${dataUri}";`;
  fs.writeFileSync(path.join(__dirname, 'client/src/assets/logoBase64.js'), jsContent);
  console.log('Successfully created base64 logo');
} catch (error) {
  console.error('Failed to read image:', error);
}

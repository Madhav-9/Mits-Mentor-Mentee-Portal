const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'College logo.jpeg');
const dest = path.join(__dirname, 'client', 'public', 'college-logo.jpeg');

try {
  fs.copyFileSync(src, dest);
  console.log('Logo copied successfully');
} catch (err) {
  console.error('Error copying logo:', err);
}

const path = require('path');
const { text } = require('stream/consumers');
console.log('directory name:' ,__dirname);
console.log('file Name:' ,__filename);

const filepath = path.join(__dirname, 'folder',file.txt);
console.log('joined path:', filepath);
const ext = path.extname('server.js');
console.log('file Extention:',ext);
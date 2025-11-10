const fs = require('fs');
// write to a file
fs.writeFileSync('example.txt','hello')
// console.l
// og("success")
fs.writeFileSyne('example.txt','Hello from node.js!');
console.log('File created successfully!');
// // read file
const  data = fs.readFileSync('example.txt', 'utf8');
console.log ('file content:',data);
// append text
fs.appendFileSync('example.text','/nThis is  new content!');
console.log('file  updated!');
// // delete file

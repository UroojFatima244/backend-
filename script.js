let a=20;
console.log(a)
console.log("hello")
// import the  file system module
const ab=require('fs');
const { text } = require('stream/consumers');
// write to a file
ab.writeFileSync('example.txt','Hello from Node.js!');
console.log('file created successfully!');
// read file
const data = ab.readFileSync('example.txt', 'utf8')
console.log('file content:', data);
// append  text
ab.appendFileSync('example.txt', '/nThis is new content!');
console.log('file updated!');
// delete file
ab.unlinkSync('example.txt');
console.log('file deleted!')

const http = require('http');
const fs = require('fs');
const path = require('path');

// create the server
const server = http.createServer((req, res) => {
    console.log('Request for:', req.url);

    if (req.url === '/' || req.url === '/index.html') {
        const filePath = path.join(__dirname, 'index.html');
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error loading HTML file.');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    } else if (req.url === '/abc.css') {
        const filePath = path.join(__dirname, 'abc.css');
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error loading CSS file.');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/css' });
                res.end(data);
            }
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 - File Not Found');
    }
});

// Define port and start server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});




// // importn require module
// const http = require('http');
// const fs = require('fs');
// const path = require('path');

// // create the server
// const server = http.createServer((req,res)) => {
//     console.log('Request for:',req.url);
//     // SERVER index.HTML
//     if (req.url==='/'|| req.url === '/index.html');
//     const filePath = path.join(__dirname, 'index.html');
//     fs.readFile(filePath,(err,data)=> {
//         if (err) {
//             res.writeHead(500,{'content-type': 'text/plain'});
//             res.end('Error loading HTML file.');
//         } else{
//             res.writeHead(200, { 'content tyoe': 'text/html'});
//             res.end(data);
//         }
//     });

// // serve styleText.css
// }
// //  else if (req.url === '/abc.css'){
// // const filePath = path.join(__dirname) =>{
// //     if (err) {
// //         res.writeHead(500,{'content-type': 'text/plain'});
// //     res.end('Error loading CSS file.');
// //     }else{
// //         res.writeHead(200,{'content-type': 'text/css'});
// //         res.end(data);
// //     }

// //     }
// // 404 for others
// // }
//  else {
//     res.writeHead(400,{'content-tyoe': 'text/css'});
//     res.end('400-File Not Found');
// }
// });
// // Define port  start server
// const PORT = 3000;
// Server.listen(PORT, ()=>{
//     console.log(`server running at http://localhost:${PORT}`);
//     });
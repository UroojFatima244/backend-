const http =require('http');
// create server
const server = http.createServer((req,res)=> {
    res.writeHead(200,{ 'content-type': 'text/plain'});
    res.end('hello,urooj! this is node.js server.');
});
// start the server
server.listen(3000, () => {
    console.log('server running at http://localhost:3000');
});


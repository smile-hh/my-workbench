const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  let p = req.url === '/' ? '/index.html' : req.url;
  let f = path.join(__dirname, p);
  fs.readFile(f, (e, d) => {
    if (e) {
      res.writeHead(404);
      res.end('Not found');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(d);
    }
  });
});

server.listen(3333, '0.0.0.0', () => {
  console.log('Server running on http://0.0.0.0:3333');
});

// node_core.js
// Simple Node core HTTP server (no frameworks)
const http = require('http');
const url = require('url');

const server = http.createServer((req,res) => {
  const u = url.parse(req.url, true);
  if (u.pathname === '/api/info') {
    res.writeHead(200, {'Content-Type':'application/json'});
    res.end(JSON.stringify({ok:true, server:'node-core', time:new Date().toISOString()}));
  } else {
    res.writeHead(404, {'Content-Type':'application/json'});
    res.end(JSON.stringify({error:'not found'}));
  }
});

server.listen(3001, ()=> console.log('Node core server listening on 3001'));

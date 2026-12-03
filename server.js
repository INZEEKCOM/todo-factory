const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

let todos = [];
let nextId = 1;

function send(res, status, body, type = 'application/json') {
  res.writeHead(status, { 'Content-Type': type });
  res.end(type === 'application/json' ? JSON.stringify(body) : body);
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'));
    return send(res, 200, html, 'text/html');
  }
  if (req.method === 'GET' && req.url === '/api/todos') {
    return send(res, 200, todos);
  }
  if (req.method === 'POST' && req.url === '/api/todos') {
    let data = '';
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => {
      const text = (JSON.parse(data || '{}').text || '').trim();
      if (!text) return send(res, 400, { error: 'text is required' });
      const todo = { id: nextId++, text };
      todos.push(todo);
      send(res, 201, todo);
    });
    return;
  }
  const match = req.url.match(/^\/api\/todos\/(\d+)$/);
  if (req.method === 'DELETE' && match) {
    const id = Number(match[1]);
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) return send(res, 404, { error: 'todo not found' });
    const [removed] = todos.splice(index, 1);
    return send(res, 200, removed);
  }
  send(res, 404, { error: 'not found' });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  server.listen(port, () => console.log(`To-do app running on http://localhost:${port}`));
}

module.exports = server;
// Exemplo simples do app mihon
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from mihon app with PrismaScan!\n');
});

server.listen(PORT, () => {
  console.log(`mihon app rodando em http://localhost:${PORT}`);
});

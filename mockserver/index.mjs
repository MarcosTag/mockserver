// ES Modules - Padrão de módulos nos navegadores (JS Moderno)
import { createServer } from 'node:http';

const hostname = '127.0.0.1';
const port = 3000;

const server = createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/plain');
  res.end('Aplicação Web servida pelo módulo HTTP nativo do Node.js');
});

server.listen(port, hostname, () => {
  console.log(`Servidor em execução: http://${hostname}:${port}/`);
});

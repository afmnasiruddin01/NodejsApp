import http from "http";
import { json } from "stream/consumers";
const PORT = 8000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html" });

  res.end("<h1> Hello world</h1>");
});

server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

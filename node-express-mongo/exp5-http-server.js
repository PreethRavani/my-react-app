// Experiment 05: Node.js HTTP Server with Routes & HTML Response
const http = require("http");

const hostname = "127.0.0.1";
const port = 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");

  if (req.url === "/") {
    res.statusCode = 200;
    res.end("<h1>Welcome to the Home Page!</h1><p>Hello from Student!</p>");
  } else if (req.url === "/about") {
    res.statusCode = 200;
    res.end("<h1>About Page</h1><p>This is the About Page.</p>");
  } else {
    res.statusCode = 404;
    res.end("<h1>404 - Page Not Found</h1>");
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

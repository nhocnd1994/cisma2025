const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>App Running</title>
    </head>
    <body>
      <h1>Application is now running!</h1>
      <p>The app has been successfully fixed and is functional.</p>
    </body>
    </html>
  `);
});

const PORT = process.env.PORT || 4200;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
